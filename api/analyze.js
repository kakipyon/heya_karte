const convert = require('heic-convert');

// 記事のtags（js/ideas.js の CONCERNS）と同じキー。mindset はAIに選ばせず、フロント側できれい度50点以下のとき付与する
const ALLOWED_CATEGORIES = ['clothes', 'small_items', 'small_space', 'paper', 'mold', 'kitchen', 'furniture', 'cable'];

const DAILY_LIMIT = 3;

// きれい度（100点満点・高いほど綺麗）の採点項目。max は配点、AIは5点刻みで各項目を採点する
// 合計はAIに計算させず、ここで足し算する（AIの計算ミスや合計のブレを防ぐため）
const KIREI_ITEMS = [
  { key: 'gomi', max: 20 },
  { key: 'yuka', max: 30 },
  { key: 'dosen', max: 20 },
  { key: 'kasanari', max: 15 },
  { key: 'heimen', max: 15 },
];
// 「次に上げやすい項目」を選ぶ順番（手をつけやすい順）
const EASY_ORDER = ['gomi', 'heimen', 'kasanari', 'dosen', 'yuka'];

const PROMPT = `もしこの画像が部屋・クローゼットの写真でない場合は、必ず以下の形式のみで返してください。
{"error":"部屋の写真をアップロードしてください"}

この部屋の写真を、次の5項目で採点してください。
各項目は必ず下の段階のどれか1つに当てはめ、その点数だけを返してください。
どちらの段階か迷った場合は、必ず低い方の段階を選んでください。

gomi（ゴミ・明らかな不要物／20点）: ペットボトル、空き箱、袋、紙くずなどが見えるか
0: 床や物の上にゴミが多数散らばっている
5: 目立つゴミが複数か所にある
10: ゴミはあるが一部にまとまっている
15: 小さなゴミが少し見える程度
20: ゴミが見当たらない

yuka（床の見える割合／30点）: 写真の中で床がどれくらい見えているか
0: 床がほぼ見えない
5: 1割程度見える
10: 2〜3割見える
15: 半分近く見える
20: 半分以上見える
25: 7〜8割見える
30: ほぼ全体が見える

dosen（動線／20点）: ドアや手前から奥へ歩ける道があるか
0: 足の踏み場がない
5: 足を置ける場所が点々とある
10: 途切れながらも奥へ進める
15: 道はあるが物をまたぐ・よける必要がある
20: 奥までまっすぐ歩ける

kasanari（物の積み重なり／15点）: 物が山になっていないか、どのくらいの高さか
0: 腰より高い山がある
5: 膝くらいの山が複数ある
10: 低い積み重ねが少しある
15: 積み重ねがない

heimen（平らな面の空き／15点）: 机・棚・台の上にどれくらい空きがあるか
0: 机や棚の上が全面埋まっている
5: 少しだけ空きがある
10: 半分ほど空いている
15: ほぼ物が置かれていない
（机や棚が写っていない場合は、床に置かれた物の上の状態で判断する）

ホコリ・汚れ・におい・おしゃれさは採点に含めないでください。

categoriesには、写真から読み取れる悩みに当てはまるものを次のリストから選んで配列で返してください。複数可（最大3つ）、当てはまるものがなければ空配列。リスト以外の値は使わないでください。
clothes: 服・衣類の収納が足りない、または散らかっている
small_items: 小物・鞄・靴・アクセサリー・ぬいぐるみ・推し活グッズなどの収納
small_space: 部屋が狭い、隙間やデッドスペースがある
paper: 書類・郵便物・机まわりの散らかり
mold: カビ・湿気が気になる
kitchen: キッチン周りの散らかり
furniture: 家具の配置やサイズが合っていない
cable: ケーブル・配線の乱れ

必ず以下のJSON形式のみで返してください。JSONの前後に文字を入れないでください。合計点は書かないでください。
{"items":{"gomi":10,"yuka":5,"dosen":0,"kasanari":5,"heimen":5},"summary":"服が床に散乱","problems":["床に衣類が多い","収納が不足","通路が塞がれている"],"categories":["clothes","small_items"],"steps":[{"time":"15分","action":"ゴミだけ捨てる"},{"time":"30分","action":"服をハンガーにかける"},{"time":"1時間","action":"床のものを収納に移す"}],"tip":"ハンガーは同じ向きに揃えると取り出しやすくなります"}`;

// AIの採点を5点刻み・配点内にそろえ、合計（きれい度）を計算する
// 5の倍数でない値は「迷ったら低い方」のルールに合わせて切り下げる
function scoreKirei(rawItems) {
  const items = {};
  KIREI_ITEMS.forEach(({ key, max }) => {
    const n = Number(rawItems && rawItems[key]);
    const v = Number.isFinite(n) ? Math.floor(n / 5) * 5 : 0;
    items[key] = Math.min(Math.max(v, 0), max);
  });
  const kirei = KIREI_ITEMS.reduce((sum, { key }) => sum + items[key], 0);
  const maxOf = Object.fromEntries(KIREI_ITEMS.map(({ key, max }) => [key, max]));
  const nextItem = EASY_ORDER.find(key => items[key] < maxOf[key]) || null;
  // 記事の振り分け（js/ideas.js）用に、従来の散らかり度（1〜10・高いほど散らかっている）も残す
  const score = Math.min(Math.max(Math.round((100 - kirei) / 10), 1), 10);
  return { items, kirei, nextItem, score };
}

// Upstash Redis（Vercel Marketplace 連携）の REST API で IP ごとの回数を数える
async function countRequest(ip) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null; // 未設定（ローカル開発など）の場合は制限しない

  const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10); // 日本時間の日付
  const key = `analyze:${ip}:${today}`;
  const response = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify([
      ['INCR', key],
      ['EXPIRE', key, 60 * 60 * 48],
    ]),
  });
  if (!response.ok) throw new Error('Rate limit store error');
  const [incr] = await response.json();
  return incr.result;
}

// IPv6 は端末のアドレス後半が頻繁に変わるので、前半4ブロック（/64）だけで数える
function clientKey(req) {
  const raw = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
    || req.headers['x-real-ip']
    || 'unknown';
  if (!raw.includes(':') || raw.includes('.')) return raw; // IPv4（::ffff:1.2.3.4 形式も含む）はそのまま

  // "2001:db8::1" のような省略表記を8ブロックに戻してから前半を取る
  const [head, tail = ''] = raw.toLowerCase().split('::');
  const headBlocks = head ? head.split(':') : [];
  const tailBlocks = raw.includes('::') && tail ? tail.split(':') : [];
  const blocks = raw.includes('::')
    ? [...headBlocks, ...Array(8 - headBlocks.length - tailBlocks.length).fill('0'), ...tailBlocks]
    : headBlocks;
  return blocks.slice(0, 4).join(':') + '::/64';
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const count = await countRequest(clientKey(req));
    if (count !== null && count > DAILY_LIMIT) {
      return res.status(429).json({ error: `AI分析は1日${DAILY_LIMIT}回までです。また明日お試しください` });
    }

    const { image, mediaType } = req.body;

let finalImage = image;
let finalMediaType = mediaType;

if (mediaType === 'image/heic' || mediaType === 'image/heif') {
  const inputBuffer = Buffer.from(image, 'base64');
  const outputBuffer = await convert({
    buffer: inputBuffer,
    format: 'JPEG',
    quality: 0.7
  });
  finalImage = outputBuffer.toString('base64');
  finalMediaType = 'image/jpeg';
}

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5',
        max_tokens: 1000,
        temperature: 0, // 同じ写真で点数がぶれにくいように
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: finalMediaType, data: finalImage }
            },
            {
              type: 'text',
              text: PROMPT
            }
          ]
        }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(500).json({ error: 'API error', detail: errText });
    }

    const data = await response.json();
    const text = data.content.map(i => i.text || '').join('');
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) {
      return res.status(500).json({ error: 'JSON not found in response' });
    }
    const result = JSON.parse(match[0]);
    if (!result.error && (!result.items || typeof result.items !== 'object')) {
      return res.status(500).json({ error: '診断結果を読み取れませんでした。もう一度お試しください' });
    }
    if (!result.error) {
      // AIが想定外の値を返しても記事の振り分けが壊れないよう、許可リストで絞る
      result.categories = Array.isArray(result.categories)
        ? result.categories.filter(c => ALLOWED_CATEGORIES.includes(c)).slice(0, 3)
        : [];
      Object.assign(result, scoreKirei(result.items));
    }
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message, detail: String(err) });
  }
}
