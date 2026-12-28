// お部屋づくりアイデア - カテゴリデータ
const IDEAS = [
 {
    id: 'danshari',
    tags: ['mindset'],
    genre: 'A',
    order: 10,
    icon: '✨',
    title: '断捨離・片付けのメリットを知ろう',
    sub: '片付けが変える、毎日の気持ち',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&q=80',
    column: `
      <div class="column-title">断捨離とは</div>
      <div class="column-h2">⚫︎「断・捨・離」それぞれの意味</div>
      <p class="column-text">「断」は新しいものを断つ、「捨」は不要なものを捨てる、「離」はものへの執着から離れること。物を減らすだけでなく、ものとの向き合い方を変える考え方。</p>
      <div class="column-title">片付けによる心理変化</div>
      <div class="column-h2">⚫︎部屋が片付くと気持ちが楽になる</div>
      <p class="column-text">散らかった部屋は視覚的なノイズが多く、無意識にストレスをかけている。片付けるだけで頭の中もすっきりする。</p>
      <div class="column-h2">⚫︎自己肯定感が上がる</div>
      <p class="column-text">「やった」という達成感が積み重なると、自分への自信につながる。小さな片付けでも十分。</p>
      <div class="column-title">片付けのメリット</div>
      <div class="column-h2">⚫︎探し物がなくなる</div>
      <p class="column-text">定位置が決まっていれば、どこに何があるか把握できる。毎朝の「あれどこ？」がなくなる。</p>
      <div class="column-h2">⚫︎掃除がしやすくなる</div>
      <p class="column-text">床に物がなければ掃除機をかけるのも拭き掃除も一瞬で終わる。</p>
      <div class="column-h2">⚫︎お金の無駄遣いが減る</div>
      <p class="column-text">何を持っているか把握できると、同じものを二重買いしなくなる。必要なものだけに囲まれた生活になる。</p>
    `,
    productGroups: []
  },
  {
    id: 'clothes',
    tags: ['clothes'],
    genre: 'B',
    order: 10,
    icon: '👗',
    title: '服・衣類の収納が追いつかない',
    sub: '手放す基準から収納術まで',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    column: `
      <div class="column-title">手放す基準を作る</div>
      <div class="column-h2">⚫︎２年間着ていない服</div>
      <p class="column-text">今日何着よう？と考えてその服を選ばないなら、自分の中で理由があるはず。</p>
      <div class="column-h2">⚫︎サイズが合わない服</div>
      <p class="column-text">「痩せたら着る」は要注意。もし痩せたら、その時にはまた新しい服が欲しくなるかも？</p>
      <div class="column-h2">⚫︎着心地の悪い服</div>
      <p class="column-text">チクチクする、生地が合わないなど、肌に合わない服は思い切って手放してみて。</p>
      <div class="column-title">「捨てる」以外の方法を選ぶ</div>
      <div class="column-h2">⚫︎捨てることに抵抗がある場合は、以下の方法を検討してみては</div>
      <ul class="column-list">
        <li>フリマアプリに出品</li>
        <li>リサイクルショップに持ち込む</li>
        <li>古着として寄付する</li>
      </ul>
    `,
  
    productGroups: [
      {
        title: 'ハンガーラック',
        note: 'お気に入りの洋服を掛けて収納できる便利アイテム。クローゼットがなくても、見せる収納としておしゃれに使える。',
        products: [
          { name: 'ドウシシャ 2段ハンガーラック', sub: '工具不要で組立可能 夏服約68着収納可能', url: 'https://www.amazon.co.jp/dp/B0FCRPWMN9?tag=heyakarte0b-22' },
          { name: 'SONGMICS ハンガーラック', sub: 'フレキシブル調整 組立簡単', url: 'https://www.amazon.co.jp/dp/B0G8XJNJHT?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'ハンガー',
        note: 'ハンガーラックと合わせて揃えるのがおすすめ。素材や色を統一すると、見た目の統一感がアップ。',
        products: [
          { name: 'Amazonベーシック ハンガー 30本', sub: 'ベルベット素材 超薄型', url: 'https://www.amazon.co.jp/dp/B0756DXV8M?tag=heyakarte0b-22' },
          { name: 'MIGABER ハンガー 20本', sub: '滑り止めPVCコーティング', url: 'https://www.amazon.co.jp/dp/B0BB5Q78X7?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'チェスト',
        note: '洋服を畳んでしまうのに便利。Tシャツやニットなど、干すと型崩れしやすい衣類の収納にぴったり。',
        products: [
          { name: 'アイリスオーヤマ チェスト 4段', sub: '豊富なサイズ展開 組み立て不要', url: 'https://www.amazon.co.jp/dp/B06WLL22DS?tag=heyakarte0b-22' },
          { name: '天馬 チェスト 4段', sub: '豊富なサイズ展開 組み立て不要 安心ロック機能', url: 'https://www.amazon.co.jp/dp/B0FN6KNZSP?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'ベッド下収納',
        note: 'デッドスペースを有効活用できる収納アイテム。購入前にベッド下の高さを確認しておくのが必須。',
        products: [
          { name: 'Amazonベーシック 布製ベッド下収納', sub: '2個セット', url: 'https://www.amazon.co.jp/dp/B07JJFF9Z9?tag=heyakarte0b-22' },
          { name: 'アイリスオーヤマ 収納ケース', sub: 'クリア', url: 'https://www.amazon.co.jp/dp/B07MKKNHRH?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '圧縮袋',
        note: 'オフシーズンの衣類をコンパクトに収納できる便利グッズ。衣替えのタイミングでまとめて使うのがおすすめ。',
        products: [
          { name: 'Amazonベーシック 衣類圧縮袋 15枚', sub: '掃除機不要・ハンドポンプ付き', url: 'https://www.amazon.co.jp/dp/B07RP7TJVT?tag=heyakarte0b-22' },
          { name: 'WANALIT 圧縮袋 12枚', sub: 'コードレス充電式ポンプ付き', url: 'https://www.amazon.co.jp/dp/B0GX5LLCP6?tag=heyakarte0b-22' },
        ]
      },
    ],
  },
  {
    id: 'floor',
    tags: ['small_items', 'small_space'],
    genre: 'B',
    order: 20,
    icon: '🛋️',
    title: '床にものが散乱している',
    sub: '定位置を作る考え方',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80',
    column: `
      <div class="column-title">なぜ床に物が散乱するのか</div>
      <div class="column-h2">⚫︎定位置がないから</div>
      <p class="column-text">床に物が散らかる一番の原因は「定位置がないこと」。置く場所が決まっていないと、床が一番楽な置き場所になってしまう。</p>
      <div class="column-title">定位置を作る2つの方法</div>
      <div class="column-h2">⚫︎物を減らす</div>
      <p class="column-text">定位置がない＝今の収納に対して物が多すぎるサイン。まず手放せるものがないか見直してみよう。</p>
      <div class="column-h2">⚫︎収納を増やす</div>
      <p class="column-text">どうしても減らしたくない物には、置き場所を作ることで解決できる。ただし収納を買う前に、今ある空きスペースを確認してから。</p>
      <div class="column-title">定位置を決めるコツ</div>
      <div class="column-h2">⚫︎「使う場所の近く」に置き場を作る</div>
      <p class="column-text">リモコンはソファの横、カバンは玄関の近くなど、使う場所のそばに定位置を作ると自然と戻せるようになる。</p>
      <div class="column-h2">⚫︎戻すのが楽な仕組みにする</div>
      <p class="column-text">蓋あり収納より蓋なし、引き出しより棚の方が戻すハードルが下がる。「めんどくさくない」が続けるコツ。</p>
      <div class="column-h2">⚫︎床に直置きしないルールを作る</div>
      <p class="column-text">「床には何も置かない」と決めるだけで意識が変わる。</p>
      <div class="column-title">まず今日できること</div>
      <div class="column-h2">⚫︎床のものを全部拾って分類する</div>
      <p class="column-text">まず全部拾って「いる・いらない・置き場所が必要」の3つに分けてみよう。</p>
      <div class="column-h2">⚫︎「ここに置く」と決めるだけでOK</div>
      <p class="column-text">収納グッズは後から。まず定位置を決めることが先。</p>
    `,
    productGroups: [
      {
        title: '収納バスケット',
        note: '定位置作りに最適な収納アイテム。蓋なしで取り出しやすく、戻すハードルが低いのがポイント。',
        products: [
          { name: '不二貿易 折りたたみコンテナ かご', sub: 'ブラック・取っ手付き', url: 'https://www.amazon.co.jp/dp/B09B3RFW51?tag=heyakarte0b-22' },
          { name: 'X XUNTAO 収納ボックス 折り畳み', sub: '蓋付き・積み重ね可能', url: 'https://www.amazon.co.jp/dp/B0BG8G194G?tag=heyakarte0b-22' },
          { name: '山善 どこでも収納ボックス 3個セット', sub: 'カラーボックス対応', url: 'https://www.amazon.co.jp/dp/B094QM64D9?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'フック・壁面収納',
        note: 'カバンや上着など「とりあえず置きがち」なものの定位置作りに。壁を使えば床が広くなる。',
        products: [
          { name: '山崎実業 ジョイントハンガー リングス', sub: 'ブラック', url: 'https://www.amazon.co.jp/dp/B0026ZBGHS?tag=heyakarte0b-22' },
          { name: 'umbra フリップフック 壁掛けフック', sub: 'シャインホワイト', url: 'https://www.amazon.co.jp/dp/B0053GBC1C?tag=heyakarte0b-22' },
          { name: '萩原 突っ張りラック 壁面収納', sub: '木目調スリム・ブラウン', url: 'https://www.amazon.co.jp/dp/B09377ML7H?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'oshi',
    tags: ['small_items'],
    genre: 'D',
    order: 10,
    icon: '🌟',
    title: '推し活・見せる収納がしたい',
    sub: '推し達がもっと輝く場所を作ろう',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
    column: `
      <p class="column-text">あなたのお部屋だから、推し達がもっと輝く場所であってほしい！まずは推しの区画にするために場所を用意。</p>
      <div class="column-title">※ まず「推し区画」の場所を決める</div>
      <div class="column-h2">⚫︎ 専用スペースを作ることが大切</div>
      <p class="column-text">推し達を飾るには、まず「ここが推し区画」と決める場所が必要。棚一段・壁一面・デスクの一角など、どこでもOK。スペースを決めることで、それ以外の場所に広がるのを防げる。</p>
      <div class="column-title">※ 見せる収納のコツ</div>
      <div class="column-h2">⚫︎ 高さをそろえると美しく見える</div>
      <p class="column-text">グッズの高さをある程度そろえると、まとまりが出てスッキリ見える。アクリルスタンドや小さなイーゼルを使うと高さ調整がしやすい。</p>
      <div class="column-h2">⚫︎ 色でまとめるとさらにおしゃれに</div>
      <p class="column-text">推しのイメージカラーに合わせた背景や小物を添えると、一気に「魅せる収納」になる。推しカラーの布やポスターを背景に敷いたり、LEDテープライトで推しカラーに染めるのもおすすめ。</p>
      <div class="column-title">※ グッズが増えすぎたら</div>
      <div class="column-h2">⚫︎ 「今推してるもの」だけ飾る</div>
      <p class="column-text">全部飾ろうとすると収拾がつかなくなる。今一番推しているものだけ飾って、他はボックスに収納するのがおすすめ。</p>
    `,
    productGroups: [
      {
        title: 'ぬいぐるみ収納',
        note: 'ハンモック式なら壁に取り付けるだけで、ぬいぐるみをおしゃれに飾れる。床置きしなくて済むので部屋もスッキリ。',
        products: [
          { name: 'Honeyera ぬいぐるみ収納ハンモック', sub: 'ハンモック式', url: 'https://www.amazon.co.jp/dp/B09TG8QP2Z?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'フィギュア・ディスプレイケース',
        note: 'ホコリから守りながらおしゃれに飾れる。アクリルケースは透明で中身が見えるのがポイント。',
        products: [
          { name: 'OOLTAKU フィギュアケース', sub: '組み立て式アクリルケース', url: 'https://www.amazon.co.jp/dp/B0CHBSZCLS?tag=heyakarte0b-22' },
          { name: '不二貿易 コレクションケース 3段', sub: 'ホワイト・強化ガラス', url: 'https://www.amazon.co.jp/dp/B01N53660V?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '棚・ラック',
        note: '推し区画を作るための土台。大容量でグッズをまとめて飾れる。',
        products: [
          { name: 'LOWYA 推し活グッズ収納 コミックラック', sub: 'スリム・大容量・ホワイト', url: 'https://www.amazon.co.jp/dp/B0CWL2NM9J?tag=heyakarte0b-22' },
          { name: 'チチロバ ワイヤー収納棚', sub: '大容量・組立簡単', url: 'https://www.amazon.co.jp/dp/B09H4NM5ZG?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '小物・缶バッジ収納',
        note: '缶バッジやキーホルダーなど細かいグッズの収納に。まとめて飾れるのでコレクションが映える。',
        products: [
          { name: 'Leap Raupe キーホルダー めじるしチャーム 120個掛け', sub: '卓上タイプ', url: 'https://www.amazon.co.jp/dp/B0GKF7QF8P?tag=heyakarte0b-22' },
          { name: 'VENGOO 缶バッジカバー 収納ファイル', sub: '缶バッジ・キーホルダー対応', url: 'https://www.amazon.co.jp/dp/B0DKS4XV3K?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '照明',
        note: '推しカラーのライトで区画を演出。RGB対応なのでどんな推しカラーにも対応できる。',
        products: [
          { name: 'Lepro LEDテープライト 5m RGB', sub: '間接照明・テープライト', url: 'https://www.amazon.co.jp/dp/B08734JYZH?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'sukima',
    tags: ['small_space'],
    genre: 'B',
    order: 30,
    icon: '📐',
    title: '隙間収納を活用したい',
    sub: 'この隙間どうにかしたい…を解決',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    column: `
      <p class="column-text">この隙間どうにかしたい、、そんな悩みはありませんか？実は隙間こそ、使い方次第で便利な収納スペースになる。</p>
      <div class="column-title">隙間収納が活躍する場所</div>
      <div class="column-h2">⚫︎冷蔵庫・洗濯機の横</div>
      <p class="column-text">キッチンや洗面所の数センチの隙間に、スリムワゴンを入れるだけで収納量が大幅にアップする。</p>
      <div class="column-h2">⚫︎デスクや棚の隙間</div>
      <p class="column-text">本や書類など縦に収納できるものに向いている。薄型ラックを入れるとデッドスペースが活きる。</p>
      <div class="column-h2">⚫︎トイレ・洗面台の横</div>
      <p class="column-text">ストック品や掃除グッズの置き場として最適。取り出しやすいキャスター付きがおすすめ。</p>
      <div class="column-title">隙間収納を選ぶポイント</div>
      <div class="column-h2">⚫︎まず幅を測ってから買う</div>
      <p class="column-text">隙間収納は数センチの差で入らないことがある。買う前に必ず幅・奥行き・高さを測ろう。</p>
      <div class="column-h2">⚫︎キャスター付きが便利</div>
      <p class="column-text">掃除のときに動かせるので、キャスター付きがおすすめ。奥の掃除もラクになる。</p>
      <div class="column-title">何を入れる？</div>
      <div class="column-h2">⚫︎ストック品・掃除用具など出番が少ないものに向いている</div>
      <p class="column-text">隙間収納は取り出す頻度が低いものと相性がいい。シャンプーの詰め替えや掃除グッズなど、まとめ買いしたストック品の置き場として活躍する。</p>
      <div class="column-h2">⚫︎毎日使うものは手前に置こう</div>
      <p class="column-text">毎日使うものは取り出しやすい場所に置くのが基本。隙間収納に詰め込みすぎないのがコツ。</p>
    `,
    productGroups: [
      {
        title: 'スリム収納ワゴン',
        note: 'キャスター付きで移動が簡単。冷蔵庫横・洗面所の隙間にぴったり。幅13〜14cmの超スリムタイプ。',
        products: [
          { name: 'SPACEKEEPER キッチンワゴン 3段', sub: '工具不要・キャスター付き・幅13cm', url: 'https://www.amazon.co.jp/dp/B09WMV7X7J?tag=heyakarte0b-22' },
          { name: 'ライクイット キッチン収納 4段', sub: '組立済み・キャスター付き・幅14cm', url: 'https://www.amazon.co.jp/dp/B0181PQ9NW?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'スリム棚・ラック',
        note: '幅30cmのスリムタイプ。本・書類・洗面用品など縦に収納したいものに最適。',
        products: [
          { name: 'SoBuy 洗面所 隙間収納 ランドリーラック', sub: '幅30cm・組立時プラスドライバー必須', url: 'https://www.amazon.co.jp/dp/B01JFP1CKM?tag=heyakarte0b-22' },
          { name: 'ぼん家具 本棚 薄型ラック', sub: '幅30cm・木製・組立時ドライバー＆ハンマー必要', url: 'https://www.amazon.co.jp/dp/B0CH82WVYT?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'noassembly',
    tags: ['furniture'],
    genre: 'D',
    order: 20,
    icon: '📦',
    title: '組立不要の家具がほしい',
    sub: '届いてすぐ使える家具をご紹介',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    column: `
      <p class="column-text">めんどくさい！得意じゃない！一人じゃできない！そんなお悩みの方に届いてすぐ使える家具をご紹介。</p>
      <div class="column-title">組立家具のデメリット</div>
      <div class="column-h2">⚫︎買ったはいいが箱のまま放置</div>
      <p class="column-text">説明書を広げて、パーツを確認して、工具を用意して…それだけでやる気が失せることも。組立不要ならその日のうちに使いはじめられる。</p>
      <div class="column-title">組立不要家具のメリット</div>
      <div class="column-h2">⚫︎届いてすぐ使える</div>
      <p class="column-text">開梱したらそのまま設置できる。組立の手間がないので、買った日に部屋が片付く。</p>
      <div class="column-h2">⚫︎引越しのときも楽</div>
      <p class="column-text">折りたたみ式や軽量タイプなら引越し時の解体・再組立も不要。一人暮らしの強い味方。</p>
      <div class="column-h2">⚫︎一人暮らしでも安心</div>
      <p class="column-text">重い板を持ち上げたり、二人がかりで作業したりする必要がない。一人でも安全に設置できる。</p>
    `,
    productGroups: [
      {
        title: '収納ワゴン',
        note: '折りたたみ式で組立不要。使わないときはコンパクトに収納できる。',
        products: [
          { name: 'Hamone キッチンワゴン スチールラック 3段', sub: '折りたたみ式・組立不要', url: 'https://www.amazon.co.jp/dp/B0D2CMK7RR?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'カラーボックス・本棚',
        note: '組立不要で届いてすぐ使える本棚。リビング・寝室・子供部屋にも。',
        products: [
          { name: 'ぼん家具 カラーボックス 木製本棚', sub: '収納ボックス・組立不要', url: 'https://www.amazon.co.jp/dp/B01G1C4SUI?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'チェスト',
        note: '組立済みで届くチェスト。引き出しがすぐ使えるので衣類収納にそのまま活用できる。',
        products: [
          { name: '天馬 チェスト 4段タンス', sub: '組立不要・組立済み', url: 'https://www.amazon.co.jp/dp/B0DSBFM62V?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'シューズボックス',
        note: '3秒で組み立て完了の透明シューズボックス。靴の中身が見えるので取り出しやすい。',
        products: [
          { name: 'AP LAB 折りたたみシューズボックス', sub: '3秒組立・透明', url: 'https://www.amazon.co.jp/dp/B0DZXMZ2F2?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'horyubox',
    tags: ['mindset'],
    genre: 'A',
    order: 20,
    icon: '🧺',
    title: '保留ボックスのすすめ（捨てるか迷ったら）',
    sub: '迷ったら捨てなくていい、一度保管しよう',
    image: 'https://images.unsplash.com/photo-1586892478025-2b5472316994?w=600&q=80',
    column: `
      <p class="column-text">片付けをしていると必ず出てくる「捨てるか迷うもの」。そんなときは無理に決断しなくていい。一度「保留ボックス」に入れて、時間をおいてから判断しよう。</p>
      <div class="column-title">保留ボックスとは</div>
      <div class="column-h2">⚫︎捨てるか迷ったものを一時的に入れておく箱</div>
      <p class="column-text">捨てるかどうかすぐ決められないものを、とりあえず箱に入れておく仕組み。「捨てる」「残す」の二択で悩む時間を減らせる。いらない箱や紙袋がおすすめ。</p>
      <div class="column-title">使い方</div>
      <div class="column-h2">⚫︎期限を決めて保管する</div>
      <p class="column-text">箱に入れたら3ヶ月〜半年の期限を決めよう。期限が来ても使わなかったものは、なくても困らなかった証拠。</p>
      <div class="column-h2">⚫︎箱から出して使ったら「必要なもの」</div>
      <p class="column-text">保留期間中に取り出して使ったものは、ちゃんと定位置を作ってあげよう。</p>
      <div class="column-title">保留ボックスのポイント</div>
      <div class="column-h2">⚫︎箱は一つだけにする</div>
      <p class="column-text">保留ボックスが増えると結局片付かない。箱一つに収まる量だけにするのがルール。</p>
      <div class="column-h2">⚫︎思い出の品は別で保管</div>
      <p class="column-text">写真や手紙など思い出の品は別枠でOK。保留ボックスは「使うかどうか迷うもの」専用にしよう。</p>
      <div class="column-title">まとめ</div>
      <p class="column-text">片付けは一度で完璧にしなくていい。迷ったら保留、期限が来たら判断。その繰り返しで少しずつ部屋は整っていく。</p>
    `,
    productGroups: []
  },
  {
    id: 'desk',
    tags: ['paper'],
    genre: 'C',
    order: 20,
    icon: '🖥️',
    title: '机周りの収納',
    sub: '作業スペースを確保しながらすっきり整理',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    column: `
      <div class="column-title">机周り収納を選ぶポイント</div>
      <div class="column-h2">⚫︎机と色・材質をそろえる</div>
      <p class="column-text">机本体と同じ色や材質のものを選ぶと統一感が出る。バラバラだと片付いていても雑然とした印象になりやすい。</p>
      <div class="column-h2">⚫︎作業スペースを確保する</div>
      <p class="column-text">収納を増やしすぎて作業スペースがなくなっては本末転倒。机の上に何も置いていない状態で、どのくらいのスペースが使えるか確認してから選ぼう。</p>
      <div class="column-h2">⚫︎しまうものを分けて考える</div>
      <p class="column-text">書類・ガジェット・文房具など、種類ごとに置き場所を分けると取り出しやすくなる。</p>
    `,
    productGroups: [
      {
        title: '机に取り付けるタイプ',
        note: '机の表面積を減らさずに収納を増やせる。スペースを有効活用したい人におすすめ。',
        products: [
          { name: 'Hoshinoi 卓上ラック 有孔ボード付き', sub: '木製・大容量', url: 'https://www.amazon.co.jp/dp/B0DY17FQLM?tag=heyakarte0b-22' },
          { name: 'VOOCYE 後付け引き出し テーブル下収納', sub: '穴あけ不要', url: 'https://www.amazon.co.jp/dp/B0DMK6VSLB?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '机に置くタイプ',
        note: '手軽に設置できる卓上収納。よく使うものをまとめて置くのに便利。',
        products: [
          { name: 'Aibiju 卓上本棚 デスク収納 2段', sub: '棚板高さ調節可・工具不要', url: 'https://www.amazon.co.jp/dp/B0D48D3ZHG?tag=heyakarte0b-22' },
          { name: 'QIYVLOS デスクオーガナイザー 小物入れ', sub: '組立不要・大容量', url: 'https://www.amazon.co.jp/dp/B0CYZL2HLN?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '書類管理',
        note: '書類や雑誌が散らかりがちな人に。立てて収納するだけで机の上がすっきり。',
        products: [
          { name: 'ALIOBC 伸縮自在ブックエンド 卓上本棚', sub: '倒れない・金属製', url: 'https://www.amazon.co.jp/dp/B09BFXM656?tag=heyakarte0b-22' },
          { name: 'ライクイット A4ファイルボックス', sub: 'A4対応', url: 'https://www.amazon.co.jp/dp/B001U3YT80?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'closet',
    tags: ['clothes', 'small_space'],
    genre: 'C',
    order: 10,
    icon: '👔',
    title: 'クローゼット収納術',
    sub: '衣類を上手に整理してクローゼットをすっきり',
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600&q=80',
    column: `
      <div class="column-title">※ クローゼット収納の基本</div>
      <div class="column-h2">⚫︎ ハンガーにかけるものと畳むものを分ける</div>
      <p class="column-text">シワになりやすいシャツやブラウスはハンガーへ。ニットなど型崩れしやすい衣類は畳んで収納しよう。</p>
      <div class="column-h2">⚫︎ 風通しを良くしてカビ対策</div>
      <p class="column-text">クローゼットは湿気がこもりやすい場所。詰め込みすぎず、除湿剤や防虫剤を活用しよう。</p>
    `,
    productGroups: [
      {
        title: 'カバン収納',
        note: 'カバンを床に置かず立てて収納。型崩れ防止にもなり、取り出しやすさもアップ。',
        products: [
          { name: '山崎実業 バッグ収納スタンド 2個組', sub: 'ホワイト', url: 'https://www.amazon.co.jp/dp/B085BT6S9M?tag=heyakarte0b-22' },
          { name: 'Hongmeru 吊り下げ収納 折りたたみ', sub: '省スペース・防湿・取り付け簡単', url: 'https://www.amazon.co.jp/dp/B08634HZCR?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '下着・靴下収納',
        note: '引き出しの中を仕切るだけで取り出しやすさが格段にアップ。毎日使うものだからこそ整えよう。',
        products: [
          { name: 'Amazonベーシック 引き出し収納オーガナイザー', sub: 'グレー・下着類用', url: 'https://www.amazon.co.jp/dp/B07JGWT8WB?tag=heyakarte0b-22' },
          { name: 'Lifewit 引き出し調節可能仕切り', sub: 'プラスチック製', url: 'https://www.amazon.co.jp/dp/B0C4L9MTB7?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '多機能ハンガー',
        note: '省スペースで効率的に収納できるハンガー。クローゼットの限られたスペースを最大限に活用しよう。',
        products: [
          { name: 'チチロバ パンツ・スラックスハンガー', sub: 'ステンレス・省スペース', url: 'https://www.amazon.co.jp/dp/B0DZT2DVVY?tag=heyakarte0b-22' },
          { name: 'DOIOWN ハンガー かたくずれ防止', sub: 'ステンレス・縦横両用・360°回転フック', url: 'https://www.amazon.co.jp/dp/B0BPS9K3ZJ?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '湿気対策',
        note: '湿気は衣類の大敵。カビや虫食いを防ぐために除湿剤・防虫剤は必須アイテム。',
        products: [
          { name: 'ドライペット 備長炭 除湿剤 タンクタイプ', sub: 'どこでも用', url: 'https://www.amazon.co.jp/dp/B09CP9TJDX?tag=heyakarte0b-22' },
          { name: 'ムシューダ 衣類用防虫剤 防カビ剤配合', sub: '衣装ケース用・無香タイプ', url: 'https://www.amazon.co.jp/dp/B087TS2PR2?tag=heyakarte0b-22' },
          { name: 'ムシューダ 衣類用防虫剤 防カビ剤配合', sub: 'クローゼット用・無香タイプ', url: 'https://www.amazon.co.jp/dp/B087TWL2Z8?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
 {
    id: 'furima',
    tags: ['mindset'],
    genre: 'A',
    order: 30,
    icon: '💰',
    title: 'フリマアプリの活用',
    sub: '売れやすいもの10選と出品時の注意点',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
    column: `
      <p class="column-text">いらないけどまだ使えそう、と思ったらフリマアプリを活用しよう。売れやすいもの10選と利用する際の注意点をまとめた。</p>
      <div class="column-title">※ 家によくある売れやすいもの10選</div>
      <ul class="column-list">
        <li>使っていない化粧品・スキンケア（未開封が特に人気）</li>
        <li>試供品・サンプルセット（旅行用サイズをまとめ売り）</li>
        <li>着なくなった服（季節の少し前に出品すると有利）</li>
        <li>バッグ・財布・ポーチ（ブランド不問でも状態が良ければ売れる）</li>
        <li>本・漫画・雑誌（全巻セットは特に売れやすい）</li>
        <li>キッチン用品（未使用のタッパー、弁当箱、マグカップなど）</li>
        <li>タオル・ハンカチ・シーツ（贈答品の未使用品は定番）</li>
        <li>文房具（ノート、ペン、シール、マステをまとめ売り）</li>
        <li>スマホ関連小物（充電器、ケーブル、ケース・動作確認を記載）</li>
        <li>空き箱・付属品（ゲーム機、ブランド品の箱や説明書だけでも需要あり）</li>
      </ul>
      <div class="column-title">※ どこを探せばいい？場所別チェックリスト</div>
      <p class="column-text">片付けのついでに、こんな場所を見直してみよう。意外と売れるものが眠っているかも。</p>
      <ul class="column-list">
        <li>洗面所 → 未開封の化粧品・試供品</li>
        <li>押し入れ → 贈答用タオル・食器</li>
        <li>本棚 → 読み終えた本・漫画</li>
        <li>クローゼット → 1年着ていない服・バッグ</li>
        <li>引き出し → 充電ケーブル・スマホケース・文房具</li>
      </ul>
      <div class="column-title">※ 出品する時に気をつける6点</div>
      <div class="column-h2">⚫︎ 発送期限を守る</div>
      <p class="column-text">忙しくてすぐ送れないなら、最初から発送日数を長めに設定しよう。</p>
      <div class="column-h2">⚫︎ 商品の状態を正直に書く</div>
      <p class="column-text">傷や汚れは隠さず写真に撮る。正直に書いておく方がトラブルになりにくい。</p>
      <div class="column-h2">⚫︎ 写真は明るく複数枚載せる</div>
      <p class="column-text">全体・正面・裏面・傷・タグや型番を撮っておくと売れやすくなる。</p>
      <div class="column-h2">⚫︎ 梱包を丁寧にする</div>
      <p class="column-text">水濡れ防止にビニール袋、壊れやすいものはプチプチを使おう。</p>
      <div class="column-h2">⚫︎ 発送したら一言連絡する</div>
      <p class="column-text">「本日発送しました」の一言で購入者も安心できる。</p>
      <div class="column-h2">⚫︎ 送料を確認する</div>
      <p class="column-text">送料込みで出品する場合は、送料を引いても利益が残るか確認しよう。</p>
    `,
    productGroups: []
  },
  {
    id: 'cable',
    tags: ['cable'],
    genre: 'B',
    order: 40,
    icon: '🔌',
    title: '配線・コードがごちゃごちゃする',
    sub: '減らす・まとめる・隠すの3ステップ',
    image: 'https://images.unsplash.com/photo-1601467450590-8c3d11cde2fd?w=600&q=80',
    column: `
      <div class="column-title">ごちゃつく原因を知る</div>
      <div class="column-h2">⚫︎使っていないケーブルが挿さりっぱなし</div>
      <p class="column-text">もう使っていない機器の充電器、何のケーブルか分からないコード。実は配線の半分くらいは「なくても困らないもの」だったりする。</p>
      <div class="column-h2">⚫︎コードが長すぎる</div>
      <p class="column-text">1mで届く場所に2mのケーブルを使うと、余った分が床でとぐろを巻くことに。長さが合っていないことが、散らかって見える一番の原因。</p>
      <div class="column-h2">⚫︎電源タップが床に直置き</div>
      <p class="column-text">床にあるタップはホコリがたまり、掃除機もかけにくく、足に引っかかる原因にも。視界にも入りやすいので、生活感が一気に出てしまう。</p>
      <div class="column-title">3ステップで整える</div>
      <div class="column-h2">⚫︎ステップ1：抜く・減らす</div>
      <p class="column-text">まずは全部のケーブルを確認して、今使っていないものを抜いてみよう。残すケーブルにはマスキングテープで「TV」「ルーター」など名前を書いておくと、あとで迷わない。</p>
      <div class="column-h2">⚫︎ステップ2：まとめる</div>
      <p class="column-text">余った長さはくるっと束ねて結束バンドで留める。何度でも付け外しできる面ファスナー（マジックテープ）タイプがおすすめ。</p>
      <div class="column-h2">⚫︎ステップ3：浮かせる・隠す</div>
      <p class="column-text">タップは床から上げるだけで印象がガラッと変わる。デスク下ならケーブルトレー、テレビ周りやルーター周りならケーブルボックスに入れてしまうのが手軽。</p>
      <div class="column-title">安全のために気をつけたいこと</div>
      <ul class="column-list">
        <li>コンセントやタップにたまったホコリは火災（トラッキング現象）の原因になるので、ときどき掃除を</li>
        <li>タップにタップをつなぐ「たこ足配線」は避ける</li>
        <li>ケーブルをきつく折り曲げたり、家具の下敷きにしたりしない</li>
        <li>ボックスに入れる場合は、熱がこもらないよう通気口のあるものを選ぶ</li>
      </ul>
    `,
    productGroups: [
      {
        title: 'まとめる',
        note: '余ったコードを束ねたり、通り道を固定したりするのに。まずは結束バンドだけでもOK。',
        products: [
          { name: '面ファスナーの結束バンド', sub: '何度でも付け外しできる', url: 'https://www.amazon.co.jp/s?k=結束バンド+面ファスナー+ケーブル&tag=heyakarte0b-22' },
          { name: '粘着式ケーブルクリップ', sub: 'デスクの裏や壁に沿わせて固定', url: 'https://www.amazon.co.jp/s?k=ケーブルクリップ+粘着&tag=heyakarte0b-22' },
        ]
      },
      {
        title: '浮かせる・隠す',
        note: 'タップやルーターを床から上げて、見えないようにまとめる。掃除もしやすくなる。',
        products: [
          { name: 'サンワサプライ クランプ式ケーブルトレー', sub: '天板に挟むだけ・穴あけ不要', url: 'https://www.amazon.co.jp/s?k=サンワサプライ+ケーブルトレー+クランプ&tag=heyakarte0b-22' },
          { name: '山崎実業 tower キャスター付きケーブル収納ラック', sub: 'タップもルーターもまとめて収納', url: 'https://www.amazon.co.jp/s?k=山崎実業+キャスター付き+ケーブル収納ラック&tag=heyakarte0b-22' },
          { name: '山崎実業 tower 壁付けケーブルラック', sub: 'コンセントごと隠せる・ペットのいたずら対策にも', url: 'https://www.amazon.co.jp/s?k=山崎実業+コンセントごと隠せる+壁付けケーブルラック&tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'kitchen',
    tags: ['kitchen'],
    genre: 'B',
    order: 50,
    icon: '🍳',
    title: 'キッチンがすぐごちゃごちゃになる',
    sub: '作業台・シンク下・コンロ周りの整え方',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
    column: `
      <div class="column-title">まずは「作業台に何も置かない」</div>
      <p class="column-text">調味料、キッチンペーパー、洗った食器。気づけば作業台がモノでいっぱいで、料理するスペースがない…ということはない？ 作業台が空いているだけで、料理も片付けもぐっとラクになる。</p>

      <div class="column-title">手放す基準を作る</div>
      <div class="column-h2">⚫︎1年以上使っていない調理器具</div>
      <p class="column-text">ホットサンドメーカー、たこ焼き器、何本もあるお玉。「いつか使う」はたいてい来ない。同じ役割のものが2つ以上あれば、1つに絞ってみて。</p>
      <div class="column-h2">⚫︎賞味期限切れの調味料・食品</div>
      <p class="column-text">棚の奥に眠っている調味料や乾物は、一度全部出して期限をチェック。同じものが2本出てきたら、ストックの持ちすぎのサイン。</p>
      <div class="column-h2">⚫︎たまり続ける紙袋・保冷剤・割り箸</div>
      <p class="column-text">「もらったから取っておく」ものは、上限を決めて。たとえば「紙袋はこの箱に入る分だけ」と決めると、増えすぎを防げる。</p>

      <div class="column-title">場所ごとに整える</div>
      <div class="column-h2">⚫︎コンロ周り：毎日使うものだけ</div>
      <p class="column-text">コンロの近くには、毎日使う調味料とよく使うツールだけ。油はねで汚れやすい場所なので、ラックや扉付きの収納に入れておくと掃除もラク。</p>
      <div class="column-h2">⚫︎シンク下：「立てる」と取り出しやすい</div>
      <p class="column-text">フライパンや鍋のふたを重ねて入れると、下のものが取り出しにくくなる。スタンドを使って本棚のように立てて収納すると、ひと目で分かってサッと取り出せる。</p>
      <div class="column-h2">⚫︎冷蔵庫の側面・壁：「浮かせる」</div>
      <p class="column-text">キッチンペーパーやラップは、マグネット式のホルダーで冷蔵庫の側面に。作業台の上が一気に空く。</p>

      <div class="column-title">きれいをキープするコツ</div>
      <ul class="column-list">
        <li>使ったら「元の場所に戻す」まででワンセット</li>
        <li>寝る前に作業台の上だけはリセットする</li>
        <li>ストックは「1つ使ったら1つ買う」でため込まない</li>
        <li>詰め込みすぎず、収納は8割を目安に</li>
      </ul>
    `,
    productGroups: [
      {
        title: 'シンク下を立てて使う',
        note: 'フライパンや鍋ぶたを立てて、排水管まわりのスペースもムダなく使う。',
        products: [
          { name: '山崎実業 tower シンク下 伸縮 鍋蓋＆フライパンスタンド', sub: '幅に合わせて伸縮・フライパンも鍋ぶたも立てて収納', url: 'https://www.amazon.co.jp/s?k=山崎実業+シンク下+伸縮+鍋蓋%26フライパンスタンド+タワー&tag=heyakarte0b-22' },
          { name: 'シンク下 伸縮ラック 2段', sub: '排水管をよけて設置・洗剤やボトルのストックに', url: 'https://www.amazon.co.jp/s?k=シンク下+収納ラック+伸縮+2段&tag=heyakarte0b-22' },
        ]
      },
      {
        title: '作業台を空ける',
        note: '浮かせる・隠す・引き出すで、作業台の上にモノを置かない。',
        products: [
          { name: '山崎実業 マグネット キッチンペーパーホルダー', sub: '冷蔵庫の側面に貼るだけ', url: 'https://www.amazon.co.jp/s?k=山崎実業+マグネット+キッチンペーパーホルダー&tag=heyakarte0b-22' },
          { name: '山崎実業 tower 隠せる調味料ラック', sub: 'コンロ横で油はねから守りながら目隠し', url: 'https://www.amazon.co.jp/s?k=山崎実業+隠せる+調味料ラック+タワー&tag=heyakarte0b-22' },
          { name: '山崎実業 tower 家電下引き出し＆スライドテーブル', sub: '炊飯器や電子レンジの下に・湯気対策にも', url: 'https://www.amazon.co.jp/s?k=山崎実業+家電下+引き出し+スライドテーブル&tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'cutefurniture',
    tags: ['furniture'],
    genre: 'D',
    order: 30,
    icon: '🎀',
    title: '見た目も妥協したくない！かわいい家具の選び方',
    sub: 'テイスト別に、お部屋が好きになる家具をご紹介',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    column: `
      <p class="column-text">収納は増えたけど、なんだか味気ない。安さと機能で選んだら、部屋が好きになれない。そんなお悩みの方に、見た目で選んでも失敗しない家具の選び方をご紹介。</p>

      <div class="column-title">かわいい家具を選ぶコツ</div>
      <div class="column-h2">⚫︎先に「テイスト」をひとつ決める</div>
      <p class="column-text">ナチュラル、くすみカラー、韓国風、レトロ。好きなものを全部集めると、ひとつひとつはかわいいのに部屋全体はちぐはぐに。まずは軸になるテイストをひとつ決めてから選ぶと、まとまりが出る。</p>
      <div class="column-h2">⚫︎色は3色までにしぼる</div>
      <p class="column-text">床や壁の色をベースに、家具の色、差し色の3つまでにすると、すっきり見える。迷ったら白・木目・ベージュをベースにすると、どのテイストにも合わせやすい。</p>
      <div class="column-h2">⚫︎大きい家具ほどシンプルに</div>
      <p class="column-text">ベッドや棚など大きい家具はシンプルなものを選び、かわいさは小さい家具や小物で足すのがおすすめ。模様替えもしやすく、飽きにくい部屋になる。</p>

      <div class="column-title">テイスト別の選び方</div>
      <div class="column-h2">⚫︎ナチュラル：木目とやわらかい素材</div>
      <p class="column-text">明るい木目にラタンやコットンを合わせると、やさしい雰囲気に。どんな部屋にもなじみやすく、はじめてでも失敗しにくいテイスト。</p>
      <div class="column-h2">⚫︎くすみカラー：グレーがかったやさしい色</div>
      <p class="column-text">くすみピンク、セージグリーン、ラベンダーなど、少しグレーを混ぜたような色。派手になりすぎず、白い家具に1〜2点足すだけで印象が変わる。</p>
      <div class="column-h2">⚫︎韓国風：白×曲線×アイボリー</div>
      <p class="column-text">白やアイボリーを中心に、丸みのある鏡やウェーブ形の小物を合わせるのがポイント。物を出しすぎないことで、あの抜け感が出る。</p>
      <div class="column-h2">⚫︎レトロ：丸いフォルムと濃いめの木</div>
      <p class="column-text">脚の細い家具や、丸みのあるデザインが特徴。濃いめの木目にマスタードやグリーンを差し色にすると、喫茶店のような落ち着いた雰囲気に。</p>

      <div class="column-title">かわいくても「使いやすさ」は外さない</div>
      <ul class="column-list">
        <li>扉付き・引き出し付きなど、中身が隠せるものを選ぶと生活感が出にくい</li>
        <li>脚付きの家具は床が見えて部屋が広く見え、掃除もしやすい</li>
        <li>デザインだけで選ばず、置く場所のサイズを測ってから買う</li>
        <li>今ある家具を全部買い替えなくても、布や小物でテイストは寄せられる</li>
      </ul>
    `,
    productGroups: [
      {
        title: 'ナチュラル',
        note: '木目とラタンでやさしい雰囲気に。どのテイストとも合わせやすい。',
        products: [
          { name: 'ベルメゾン 洗えるラタン風バスケット', sub: '水洗いできる樹脂製・洗面所やランドリーにも', url: 'https://www.amazon.co.jp/dp/B0BD3JQ917?tag=heyakarte0b-22' },
          { name: 'スリーピー 木製オープンラック 2段', sub: '天然木の桐材（無垢）・見せる収納にも', url: 'https://www.amazon.co.jp/dp/B07TZNZ7Z2?tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'くすみカラー',
        note: '白い家具に1〜2点足すだけで、部屋の印象がやわらかくなる。',
        products: [
          { name: '白井産業 カラーボックス ルチカ 3段', sub: 'グレイッシュピンク・ヘイズグリーンなどくすみカラー6色', url: 'https://www.amazon.co.jp/dp/B0CCCZ1LLD?tag=heyakarte0b-22' },
          { name: 'ぼん家具 ふた付き収納ボックス', sub: 'カラーボックスに入るサイズ・折りたたみ式', url: 'https://www.amazon.co.jp/dp/B0113YDDLE?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '韓国風',
        note: '白・アイボリーと曲線のデザインで抜け感を出す。',
        products: [
          { name: 'Russel ウェーブミラー', sub: '壁掛け・卓上の2WAY・ホワイトなど5色', url: 'https://www.amazon.co.jp/dp/B0CGPYH6MR?tag=heyakarte0b-22' },
          { name: '山崎実業 tower 丸型サイドテーブル', sub: '天然木の天板×スチール・ベッド横やソファ横に', url: 'https://www.amazon.co.jp/s?k=山崎実業+tower+丸型サイドテーブル&tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'レトロ',
        note: '丸いフォルムと濃いめの木目で落ち着いた雰囲気に。',
        products: [
          { name: '天然木ミンディ材 キャビネット チェスト 幅80', sub: '完成品・脚付き・引き出しで生活感を隠せる', url: 'https://www.amazon.co.jp/dp/B0C5HMR6L1?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'entrance',
    tags: ['small_items'],
    genre: 'C',
    order: 30,
    icon: '🚪',
    title: '素敵なお家は玄関から',
    sub: '靴・傘・鍵・出かける前の小物の定位置づくり',
    image: 'https://images.unsplash.com/photo-1771354959667-96360bf59eab?w=600&q=80',
    column: `
      <p class="column-text">玄関は、帰ってきて最初に目に入る場所。靴が出しっぱなし、傘が立てかけたまま、鍵がどこかへ行った…。玄関が片付くと家全体がすっきり見えて、出かける準備もラクになる。</p>

      <div class="column-title">まずは「出しておく靴」を決める</div>
      <div class="column-h2">⚫︎出しっぱなしは1人1足まで</div>
      <p class="column-text">たたきに出しておく靴は、毎日はく1足だけ。それ以外は靴箱へ。たたきに何もないだけで、玄関は広く見える。</p>
      <div class="column-h2">⚫︎靴箱は「はかない靴」から見直す</div>
      <p class="column-text">何年もはいていない靴、きつくて痛い靴は手放す候補。靴箱に余裕ができると、出しっぱなしの靴も戻しやすくなる。</p>
      <div class="column-h2">⚫︎足りないときは「縦」に増やす</div>
      <p class="column-text">靴箱の中の空いた高さに伸縮ラックを入れると、同じ棚に靴を2段で並べられる。</p>

      <div class="column-title">傘は「本数」と「置き場所」を決める</div>
      <div class="column-h2">⚫︎家族の人数＋1本まで</div>
      <p class="column-text">気づくと増えているビニール傘。家族の人数分＋予備1本を目安にして、それ以外は手放そう。</p>
      <div class="column-h2">⚫︎床に置かない・ドアにつける</div>
      <p class="column-text">玄関が狭いなら、スリムな傘立てか、玄関ドアにつけるマグネット式の傘立てがおすすめ。ぬれた傘は乾かしてからしまうと、ニオイやカビを防げる。</p>

      <div class="column-title">鍵は「帰ったらすぐ掛ける」</div>
      <div class="column-h2">⚫︎置き場所は1か所だけ</div>
      <p class="column-text">カバンの中、テーブルの上、ポケット…と置き場所が増えるほど、探す時間も増える。玄関ドアや靴箱の横にキーフックをつけて、帰ったらすぐ掛けるのを習慣にしよう。家族の鍵も同じ場所にまとめると、「鍵どこ？」がなくなる。</p>

      <div class="column-title">出かける前の小物も玄関にまとめる</div>
      <p class="column-text">マスク、ハンカチ、エコバッグ、印鑑…。出かける直前に家の中を探し回るものは、玄関に定位置を作ると忘れ物が減る。</p>
      <ul class="column-list">
        <li>マスク・ティッシュ：ドアにつけるケースやトレイに</li>
        <li>印鑑・ボールペン：宅配の受け取り用に、キーフックの近くへ</li>
        <li>エコバッグ：折りたたんでカゴやフックに</li>
        <li>日焼け止め・虫よけ：季節のものは小さなトレイにまとめる</li>
      </ul>
      <p class="column-text">置くものを増やしすぎると玄関がごちゃつくので、「毎日使うものだけ」にしぼるのがポイント。</p>

      <p class="column-text">※マグネット式の収納は、スチール製のドアや壁にしかつかない。買う前に磁石がつくか確認してね。</p>
    `,
    productGroups: [
      {
        title: '靴',
        note: '靴箱の中やたたきの上を、縦に使って収納量を増やす。',
        products: [
          { name: '山崎実業 伸縮シューズラック フレーム', sub: '幅41〜70cmで伸縮・下駄箱の下にも収まる', url: 'https://www.amazon.co.jp/dp/B008F0SZUY?tag=heyakarte0b-22' },
          { name: '山崎実業 tower 浮かせる伸縮シューズラック', sub: '幅45.5〜80cm・たたきの上の空間を使える', url: 'https://www.amazon.co.jp/dp/B09R6XCT4B?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '傘置き',
        note: '狭い玄関でも場所を取らない、スリム型とドアにつけるタイプ。',
        products: [
          { name: '山崎実業 tower スリム傘立て', sub: '玄関の隅に置けるコンパクトサイズ', url: 'https://www.amazon.co.jp/dp/B085K9KFQM?tag=heyakarte0b-22' },
          { name: '山崎実業 マグネット傘立て スマート', sub: 'スチール製の玄関ドアに磁石でつける', url: 'https://www.amazon.co.jp/dp/B00B547YSG?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '鍵置き',
        note: '帰ったらすぐ掛けられる場所に。トレイ付きなら印鑑や小銭も置ける。',
        products: [
          { name: '山崎実業 マグネットキーフック＆トレイ スマート', sub: '鍵を掛けて、トレイに印鑑や小物も', url: 'https://www.amazon.co.jp/dp/B0154HAWHE?tag=heyakarte0b-22' },
          { name: '山崎実業 マグネットキーフック リン', sub: '木目調・カバーの中に印鑑をしまえる', url: 'https://www.amazon.co.jp/dp/B00A3MW3D2?tag=heyakarte0b-22' },
        ]
      },
      {
        title: '出かける前の小物',
        note: 'マスクやティッシュを玄関ドアにまとめて、取り忘れを防ぐ。',
        products: [
          { name: '山崎実業 tower マグネットマスクホルダー トレー付き', sub: 'マスクを掛けて、トレーに鍵や小物も置ける', url: 'https://www.amazon.co.jp/dp/B0B8SG6Z9M?tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'bosai',
    tags: ['small_items'],
    genre: 'C',
    order: 60,
    icon: '🎒',
    title: '防災グッズを常備しておこう',
    sub: '水・食料・トイレから。普段の暮らしの延長で備える',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    column: `
      <p class="column-text">防災グッズは「全部そろえなきゃ」と思うと手が止まってしまう。まずは優先度の高いものから、少しずつで大丈夫。しまう場所まで決めておくと、いざというときに慌てない。</p>
      <div class="column-title">まずそろえたい優先度の高い6つ</div>
      <p class="column-text">自治体が公開している備蓄の目安では、次の6つが特に優先度の高いものとされている。</p>
      <ul class="column-list">
        <li>飲料水</li>
        <li>食料（主食・おかず）</li>
        <li>携帯トイレ（簡易トイレ）</li>
        <li>カセットコンロ・カセットボンベ</li>
        <li>モバイルバッテリー</li>
        <li>現金（小銭も）</li>
      </ul>
      <div class="column-title">どれくらい用意する？</div>
      <div class="column-h2">⚫︎期間は「最低3日分、できれば1週間分」</div>
      <p class="column-text">災害のあと、支援物資がすぐ届くとは限らない。まずは3日分を目標に、慣れてきたら1週間分まで増やしていこう。</p>
      <div class="column-h2">⚫︎水は1人1日3リットルが目安</div>
      <p class="column-text">飲み水だけでなく、調理に使う分も含めた量。3日分なら1人9リットル、2リットルのペットボトルで5本ほど。</p>
      <div class="column-h2">⚫︎トイレは1人1日5回分が目安</div>
      <p class="column-text">断水すると、トイレが使えなくなることがある。水や食料に比べて後回しにしがちなので、意識して用意しておきたい。</p>
      <p class="column-text">※ 数字は自治体が公開している目安。家族の人数や住んでいる地域で変わるので、お住まいの自治体の情報も見てみてね。</p>
      <div class="column-title">「ローリングストック」なら無理なく続く</div>
      <div class="column-h2">⚫︎普段の食品を少し多めに買って、古いものから使う</div>
      <p class="column-text">レトルト食品、缶詰、乾麺、飲み物などを少し多めに買い置きして、食べた分だけ買い足す方法。賞味期限が切れる心配が少なく、普段食べ慣れているものを備えられる。非常食を買って棚の奥にしまい込み、期限切れに気づかない…を防げる。</p>
      <div class="column-title">片付けの視点で「しまう場所」を決める</div>
      <div class="column-h2">⚫︎1か所にまとめて、家族みんなが分かるように</div>
      <p class="column-text">あちこちに分散すると、何がどれだけあるか分からなくなる。置き場所を決めて、入っているものをメモしておこう。</p>
      <div class="column-h2">⚫︎持ち出す袋はすぐ取れる場所に</div>
      <p class="column-text">避難するときに持ち出すリュックは、玄関や寝室など、すぐ手に取れる場所がおすすめ。重い水などの備蓄は、取り出しやすい低めの位置に置こう。</p>
      <div class="column-h2">⚫︎ときどき見直す</div>
      <p class="column-text">賞味期限、電池や充電、薬の期限は定期的にチェック。年に1〜2回、「見直す日」を決めておくと忘れにくい。</p>
    `,
    productGroups: [
      {
        title: '水・食料',
        note: 'まずはここから。保存水は長期保存できるタイプが便利。食料は普段食べ慣れたものを少し多めに。',
        products: [
          { name: '長期保存できる飲料水（2L×6本）', sub: '1人1日3Lが目安', url: 'https://www.amazon.co.jp/s?k=保存水+2L+6本+長期保存&tag=heyakarte0b-22' },
          { name: 'アルファ米の非常食セット', sub: 'お湯や水を注ぐだけ・軽くて場所を取らない', url: 'https://www.amazon.co.jp/s?k=アルファ米+非常食+セット&tag=heyakarte0b-22' },
          { name: 'レトルト・缶詰のローリングストックセット', sub: '普段食べながら備える', url: 'https://www.amazon.co.jp/s?k=ローリングストック+非常食+レトルト+缶詰&tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'トイレ',
        note: '断水時に一番困りやすい。凝固剤や消臭袋が入っているタイプが使いやすい。',
        products: [
          { name: '携帯トイレ 50回分セット', sub: '1人1日5回が目安', url: 'https://www.amazon.co.jp/s?k=携帯トイレ+簡易トイレ+50回&tag=heyakarte0b-22' },
        ]
      },
      {
        title: '調理・明かり・電源',
        note: '停電や断水のときに、温かい食事と明かり、スマホの充電を確保する。',
        products: [
          { name: 'イワタニ カセットコンロ＋カセットボンベ', sub: '温かい食事が取れる', url: 'https://www.amazon.co.jp/s?k=イワタニ+カセットコンロ+カセットボンベ+セット&tag=heyakarte0b-22' },
          { name: 'LEDランタン・懐中電灯', sub: '部屋全体を照らせるランタンが便利', url: 'https://www.amazon.co.jp/s?k=LEDランタン+懐中電灯+防災&tag=heyakarte0b-22' },
          { name: '大容量モバイルバッテリー', sub: 'スマホを何度か充電できるもの', url: 'https://www.amazon.co.jp/s?k=モバイルバッテリー+大容量+防災&tag=heyakarte0b-22' },
          { name: '手回し充電ラジオライト', sub: '情報収集・充電・ライトが1台で', url: 'https://www.amazon.co.jp/s?k=手回し充電+ラジオ+ライト+防災&tag=heyakarte0b-22' },
        ]
      },
      {
        title: '持ち出し用リュック',
        note: '避難が必要なときのために。最初から必要なものが入っているセットなら、迷わずそろえられる。',
        products: [
          { name: '防災リュック 1人用セット', sub: '必要なものがまとめて入っている', url: 'https://www.amazon.co.jp/s?k=防災セット+1人用+防災リュック&tag=heyakarte0b-22' },
        ]
      },
      {
        title: 'しまう・まとめる',
        note: '備蓄は置き場所が決まっていると管理しやすい。ふた付きのボックスで、見直す日にそのまま確認できる。',
        products: [
          { name: '防災グッズ用の収納ボックス', sub: 'ふた付き・積み重ねOK', url: 'https://www.amazon.co.jp/s?k=防災グッズ+収納ボックス+ふた付き&tag=heyakarte0b-22' },
        ]
      },
    ]
  },
  {
    id: 'dispose',
    tags: ['mindset'],
    genre: 'A',
    order: 40,
    icon: '🗑️',
    title: '捨て方に迷うものの手放し方',
    sub: '大型家具・コスメ・電池・ぬいぐるみ',
    image: 'https://images.unsplash.com/photo-1591528287446-43c9c0e1075e?w=600&q=80',
    column: `
      <p class="column-text">片付けをしていると、「これ、どうやって捨てるの？」と手が止まるものが出てくる。捨て方が分からないまま置いておくと、また部屋に戻ってしまいがち。気になるものから読んでみてね。</p>
      <p class="column-text">※ごみの出し方は市区町村によって違う。最後はお住まいの自治体のルールで確認してね。</p>
    `,
    productGroups: []
  },
  {
    id: 'dispose_furniture',
    parent: 'dispose',
    genre: 'A',
    order: 10,
    icon: '🛋️',
    title: '大きな家具の手放し方がわからない',
    sub: '売る・譲る・粗大ごみの選び方',
    image: 'https://images.unsplash.com/photo-1703296958227-d01823347876?w=600&q=80',
    column: `
      <div class="column-title">大型家具は「重い・大きい」で止まりやすい</div>
      <p class="column-text">使っていないソファや棚があると分かっていても、運ぶのが大変で後回しに…。でも、手放し方の選択肢を知っておくと、意外とすぐに動ける。</p>

      <div class="column-title">まずは「次の人に使ってもらう」</div>
      <div class="column-h2">⚫︎リサイクルショップの出張買取</div>
      <p class="column-text">家まで見に来て、そのまま運び出してくれるお店も。ブランド家具や状態のいいものは、値段がつくことも。</p>
      <div class="column-h2">⚫︎フリマアプリ・地元の譲り合いサービス</div>
      <p class="column-text">大型家具は送料が高くなりがちなので、取りに来てもらえる地元の譲り合いサービスが便利。</p>
      <div class="column-h2">⚫︎友人・知人に声をかける</div>
      <p class="column-text">引っ越しや新生活の時期は、ちょうど家具を探している人が見つかりやすいタイミング。</p>

      <div class="column-title">自治体の粗大ごみに出す</div>
      <ul class="column-list">
        <li>自治体の粗大ごみ受付（電話やネット）に申し込む</li>
        <li>コンビニなどで処理券（シール）を買って貼る</li>
        <li>指定された日に、指定の場所へ出す</li>
      </ul>
      <p class="column-text">引っ越しシーズンや年末は予約が埋まりやすいので、早めの申し込みがおすすめ。自分で処理施設に持ち込むと、安くなる自治体もある。</p>

      <div class="column-title">「無料回収」の業者には注意</div>
      <p class="column-text">トラックで巡回したり、チラシやネット広告で「無料回収」をうたったりする業者の中には、自治体の許可を持たない業者もいる。高額な料金を請求されたり、不法投棄されたりするトラブルも起きているので、頼むなら自治体の許可業者かどうかを確認してからにしよう。</p>

      <p class="column-text">※粗大ごみのルールや料金は市区町村によって違う。お住まいの自治体のホームページで確認してね。</p>
    `,
    productGroups: []
  },
  {
    id: 'dispose_cosmetics',
    parent: 'dispose',
    genre: 'A',
    order: 20,
    icon: '💄',
    title: '使いかけのコスメが捨てられない',
    sub: '中身と容器の分け方・捨てどき',
    image: 'https://images.unsplash.com/photo-1522337956741-4b9ce9700652?w=600&q=80',
    column: `
      <div class="column-title">捨てどきの目安を知る</div>
      <div class="column-h2">⚫︎開封してから時間がたったもの</div>
      <p class="column-text">マスカラやリキッドアイライナーは、開封後3か月ほどが目安と言われている。ファンデーションや口紅も、開封から1年を過ぎたら見直しを。</p>
      <div class="column-h2">⚫︎ニオイ・色・質感が変わったもの</div>
      <p class="column-text">油っぽいニオイがする、分離している、色が変わった…。肌トラブルの原因にもなるので、手放しどき。</p>
      <div class="column-h2">⚫︎肌に合わなかったもの</div>
      <p class="column-text">「もったいない」と取っておいても、結局使わないことがほとんど。未開封なら、家族や友人に譲るのもひとつ。</p>

      <div class="column-title">基本は「中身」と「容器」を分ける</div>
      <p class="column-text">中身は可燃ごみ、容器は素材ごと（プラスチック・ビン・金属）に分けて出すのが基本。</p>
      <div class="column-h2">⚫︎リキッドファンデ・乳液など液体のもの</div>
      <p class="column-text">牛乳パックやビニール袋に古い布や新聞紙を詰めて、中身を染み込ませてから可燃ごみに。排水口に流すのはNG。</p>
      <div class="column-h2">⚫︎パウダー・アイシャドウ・口紅</div>
      <p class="column-text">残った中身は綿棒やティッシュでかき出して可燃ごみへ。粉が飛び散らないように、新聞紙で包むと安心。</p>
      <div class="column-h2">⚫︎マニキュア</div>
      <p class="column-text">中身を新聞紙や布に出して乾かしてから可燃ごみに。ビンとふたは分けて出そう。</p>
      <div class="column-h2">⚫︎「火気厳禁」のチューブ</div>
      <p class="column-text">中身が残ったまま捨てると、破裂の原因になることも。できるだけ中身を出してから捨てよう。</p>

      <p class="column-text">※容器の分別は市区町村によって違う。お住まいの自治体のルールで確認してね。</p>
    `,
    productGroups: []
  },
  {
    id: 'dispose_danger',
    parent: 'dispose',
    genre: 'A',
    order: 30,
    icon: '🔋',
    title: '電池やスプレー缶の捨て方が不安',
    sub: '火事にならないための正しい出し方',
    image: 'https://images.unsplash.com/photo-1640545232337-5cb2c7b24ca8?w=600&q=80',
    column: `
      <div class="column-title">捨て方をまちがえると火事の原因に</div>
      <p class="column-text">モバイルバッテリーやスプレー缶をふつうのごみに混ぜると、ごみ収集車や処理施設で火事になることがある。片付けで出てきたら、ほかのごみとは分けておこう。</p>

      <div class="column-title">モバイルバッテリー・充電式の電池</div>
      <div class="column-h2">⚫︎燃えないごみに混ぜるのは絶対NG</div>
      <p class="column-text">モバイルバッテリーやスマホ、ハンディファンなどに入っているリチウムイオン電池は、つぶれると発火することがある。</p>
      <ul class="column-list">
        <li>家電量販店などにある「小型充電式電池リサイクルBOX」に入れる</li>
        <li>自治体の電池回収日や回収ボックスを利用する</li>
        <li>端子部分にテープを貼って絶縁してから出す</li>
        <li>ふくらんだり変形したりしているものは回収ボックスに入れず、自治体に相談する</li>
      </ul>

      <div class="column-title">乾電池・ボタン電池</div>
      <p class="column-text">乾電池は自治体の分別ルールに沿って出す。ボタン電池は、家電量販店などの回収缶に入れられることが多い。どちらも端子にテープを貼っておくと安心。</p>

      <div class="column-title">スプレー缶・カセットボンベ</div>
      <p class="column-text">中身はできるだけ使い切ろう。穴をあけるかどうかは自治体によってルールが違い、最近は「穴あけ不要」の自治体も増えている。自己判断で穴をあけず、ルールを確認してから出そう。</p>

      <p class="column-text">※回収方法は市区町村によって違う。お住まいの自治体のホームページで確認してね。</p>
    `,
    productGroups: []
  },
  {
    id: 'dispose_doll',
    parent: 'dispose',
    genre: 'A',
    order: 40,
    icon: '🧸',
    title: 'ぬいぐるみや人形を手放せない',
    sub: '気持ちよく見送るための方法',
    image: 'https://images.unsplash.com/photo-1577368089740-7bbf4e2d9b63?w=600&q=80',
    column: `
      <div class="column-title">捨てられないのは、大切にしてきた証拠</div>
      <p class="column-text">顔があるものは、どうしても「ごみ」として扱いにくいもの。手放せない気持ちは自然なこと。無理に捨てなくても、気持ちよく見送る方法はいくつもある。</p>

      <div class="column-title">手放す前に考えたいこと</div>
      <div class="column-h2">⚫︎本当に大切なものだけ残す</div>
      <p class="column-text">全部を手放す必要はない。思い出の強い1〜2体だけ残して、飾る場所を決めてあげるのもひとつの方法。</p>
      <div class="column-h2">⚫︎写真に残す</div>
      <p class="column-text">手放す前に写真を撮っておくと、思い出は手元に残る。並べて撮ると、意外と気持ちの整理がつく。</p>

      <div class="column-title">気持ちよく見送る方法</div>
      <div class="column-h2">⚫︎寺社の人形供養に持ち込む</div>
      <p class="column-text">人形供養をしてくれる寺社では、僧侶による読経などのあとにお焚き上げをするのが一般的。受付の時期や、ぬいぐるみが対象かどうかは寺社によって違うので、事前に確認を。</p>
      <div class="column-h2">⚫︎供養祭・郵送の供養サービスを使う</div>
      <p class="column-text">葬儀場などが開く「人形供養祭」や、箱に詰めて送るだけの郵送供養サービスもある。近くに受け付けてくれる寺社がない人にも便利。</p>
      <div class="column-h2">⚫︎寄付する・譲る</div>
      <p class="column-text">きれいなぬいぐるみは、寄付を受け付けている団体に送って、また誰かに遊んでもらう方法も。寄付先によって受け付ける条件が違うので、事前に確認しよう。</p>
      <div class="column-h2">⚫︎自宅で見送る</div>
      <p class="column-text">ごみとして出す場合も、「ありがとう」と声をかけてから、白い紙や布で包んで出すと、気持ちの区切りがつきやすくなる。顔を布で覆うだけでも、心理的なハードルが下がる。</p>
    `,
    productGroups: []
  },
  // 今後ここにカテゴリを追加していく
];

// ジャンル→番号の順に並べた記事一覧（まとめ記事の子記事は一覧に出さない）
function sortedIdeas() {
  return IDEAS.filter(i => !i.parent).sort((a, b) => {
    if (a.genre !== b.genre) return a.genre.localeCompare(b.genre);
    return a.order - b.order;
  });
}

// ===== 悩み別の記事ルーティング =====
// 記事の tags と同じキー。新しい悩みを足すときは、ここと api/analyze.js のカテゴリ一覧に追加する
const CONCERNS = [
  { key: 'clothes',     icon: '👗', label: '服の収納' },
  { key: 'small_items', icon: '🧸', label: '小物・鞄・靴・推し活グッズ' },
  { key: 'small_space', icon: '📐', label: '狭い・隙間を活かしたい' },
  { key: 'paper',       icon: '🗂️', label: '書類・机まわり' },
  { key: 'kitchen',     icon: '🍳', label: 'キッチン' },
  { key: 'mold',        icon: '💧', label: 'カビ・湿気' },
  { key: 'cable',       icon: '🔌', label: '配線・コード' },
  { key: 'furniture',   icon: '🛋️', label: '家具を選びたい' },
  { key: 'mindset',     icon: '🌱', label: '片付けのやる気・手放し方' },
];

// 指定タグを持つ記事（ジャンル→番号順）
function ideasByTag(tag) {
  return sortedIdeas().filter(i => (i.tags || []).includes(tag));
}

// 記事が1件以上ある悩みだけ（記事がまだ無い悩みは選択肢に出さない）
function availableConcerns() {
  return CONCERNS.filter(c => ideasByTag(c.key).length > 0);
}

// 診断結果から、片付け後に見せる記事を最大max件選ぶ
// ・各カテゴリから1件ずつ → 枠が余れば同じカテゴリの別記事
// ・きれい度50点以下は mindset の記事を必ず入れる（AIの出力には依存させない）
function pickRecommendedIdeas(categories, kirei, max = 3) {
  const known = CONCERNS.map(c => c.key);
  const cats = [...new Set(categories || [])].filter(c => c !== 'mindset' && known.includes(c));
  const wantMindset = typeof kirei === 'number' && kirei <= 50;
  const mindsetSlots = wantMindset ? (cats.length > 0 ? 1 : 2) : 0;
  const physicalMax = max - mindsetSlots;
  const picked = [];
  const has = idea => picked.some(p => p.id === idea.id);

  cats.forEach(c => {
    if (picked.length >= physicalMax) return;
    const idea = ideasByTag(c).find(i => !has(i));
    if (idea) picked.push(idea);
  });
  cats.forEach(c => {
    ideasByTag(c).forEach(i => {
      if (picked.length < physicalMax && !has(i)) picked.push(i);
    });
  });

  if (wantMindset) {
    ideasByTag('mindset').slice(0, mindsetSlots).forEach(i => { if (!has(i)) picked.push(i); });
  }
  return picked;
}

// 記事カード（一覧と同じ見た目・タップで記事を開く）
function ideaCardHtml(idea) {
  return `
    <div class="idea-card" onclick="openIdea('${idea.id}')">
      <div class="idea-header">
        <div>
          <div class="idea-icon">${idea.icon}</div>
          <div class="idea-title">${idea.title}</div>
          <div class="idea-sub">${idea.sub}</div>
        </div>
        <div class="idea-arrow">›</div>
      </div>
    </div>`;
}

// まとめ記事なら子記事を、子記事なら同じまとめの他の子記事をカードで並べる
function seriesSectionHtml(idea) {
  const parentId = idea.parent || idea.id;
  const series = IDEAS.filter(i => i.parent === parentId && i.id !== idea.id).sort((a, b) => a.order - b.order);
  if (series.length === 0) return '';
  return `
    <div class="other-ideas-section">
      <div class="other-ideas-title">${idea.parent ? '同じシリーズの記事' : 'くわしく読む'}</div>
      ${series.map(ideaCardHtml).join('')}
    </div>`;
}

// 一覧を描画
function renderIdeas() {
  const container = document.getElementById('ideas-container');
  if (!container) return;
  container.innerHTML = sortedIdeas().map(idea => `
    <div class="idea-card" onclick="openIdea('${idea.id}')">
      <div class="idea-header">
        <div>
          <div class="idea-icon">${idea.icon}</div>
          <div class="idea-title">${idea.title}</div>
          <div class="idea-sub">${idea.sub}</div>
        </div>
        <div class="idea-arrow">›</div>
      </div>
    </div>
  `).join('') + '<div style="text-align:center;padding:20px;color:#ccc;font-size:13px">他のカテゴリも順次追加予定です</div>';
}

// 詳細ページを開く
function openIdea(id) {
  const idea = IDEAS.find(i => i.id === id);
  if (!idea) return;

  const detail = document.getElementById('idea-detail');
  const body = document.getElementById('idea-detail-body');

  body.innerHTML = `
    ${idea.image ? `<img src="${idea.image}" class="idea-detail-image" alt="${idea.title}">` : ''}
    <div class="idea-detail-header">
      <div class="idea-detail-icon">${idea.icon}</div>
      <div class="idea-detail-title">${idea.title}</div>
      <div class="idea-detail-sub">${idea.sub}</div>
    </div>
    <div class="column-section">${idea.column}</div>
    ${seriesSectionHtml(idea)}
    ${idea.productGroups.length > 0 ? `
      <div class="action-btn-section">
        <button class="action-btn" onclick="switchTab(0)">📷 部屋を撮って片付けをはじめる</button>
      </div>
      <div class="warning-box">
        <div class="warning-title">⚠️ 新しくものを買う前に確認</div>
        <p class="warning-text">置く場所がない場合、物を増やす前に手放してから。</p>
        <p class="warning-text">買う前には必ずサイズを測り、ゴミを買わないように。</p>
      </div>
      <div class="products-section">
        <div class="products-title">🛍️ 収納を整えるならこれ</div>
        ${idea.productGroups.map(group => `
          <div class="product-group-title">${group.title}</div>
          ${group.note ? `<p class="product-group-note">${group.note}</p>` : ''}
          ${group.products.map(p => `
            <div class="idea-product-card" onclick="window.open('${p.url}','_blank')">
              <div class="idea-product-info">
                <div class="idea-product-name">${p.name}</div>
                <div class="idea-product-sub">${p.sub}</div>
              </div>
              <div class="idea-product-btn">Amazon →</div>
            </div>
          `).join('')}
        `).join('')}
        <div class="affiliate-note">※ 商品リンクはアフィリエイトリンクです（PR）<br>※ サイズ・カラー・品番などは商品ページでよくご確認のうえ、ご購入ください</div>
      </div>
    ` : ''}
  `;

  detail.style.display = 'block';
  detail.scrollTop = 0; // 記事画面は独自にスクロールするので、こちらをリセットして必ず先頭から表示
  history.pushState({ ideaId: id }, '', '');
  window.scrollTo(0, 0);
  // 他の記事一覧を追加
  const others = sortedIdeas().filter(i => i.id !== id);
  if (others.length > 0) {
    body.innerHTML += `
      <div class="other-ideas-section">
        <div class="other-ideas-title">他の記事を読む</div>
        ${others.map(o => `
          <div class="idea-card" onclick="openIdea('${o.id}')">
            <div class="idea-header">
              <div>
                <div class="idea-icon">${o.icon}</div>
                <div class="idea-title">${o.title}</div>
                <div class="idea-sub">${o.sub}</div>
              </div>
              <div class="idea-arrow">›</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
}

// 戻るボタン対応
window.addEventListener('popstate', function(e) {
  const detail = document.getElementById('idea-detail');
  if (detail && detail.style.display === 'block') {
    detail.style.display = 'none';
    window.scrollTo(0, 0);
  }
});

document.addEventListener('DOMContentLoaded', renderIdeas);
