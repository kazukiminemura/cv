export const experience = [
  {
    period: '2025.08 — 現在',
    role: 'Application & AI Engineer',
    company: 'Intel Kabushiki Kaisha',
    location: 'Tokyo, Japan',
    current: true,
    description:
      '日本のPCメーカーに向けたWi-Fi・LANの技術支援と、AI PCアプリケーションの開発。顧客の製品開発とAIエコシステムの拡大を支援。',
    highlights: [
      '日本のOEM顧客で16件のデザインウィンを獲得。',
      '40名以上のVPクラスの参加者に、AIを活用した開発セミナーを実施。',
      'AI PC上で動作するゴルフスイング・アドバイザーを開発。',
    ],
  },
  {
    period: '2022.07 — 2025.07',
    role: 'Software Technical Consultant Engineer',
    company: 'Intel Kabushiki Kaisha',
    location: 'Tokyo, Japan',
    current: false,
    description:
      'AI推論、コンパイラ、HPC領域の技術コンサルティング。企業の開発チームと連携し、アーキテクチャ設計、最適化、ツールチェーンの課題解決を担当。',
    highlights: [
      'vLLMのSYCL移植を主導し、Intel XPU上で生成AIモデルの推論実行とベンチマーク測定を可能にした。',
      'Intel VTuneでvLLMのTransformer推論をプロファイリングし、スレッド並列化とメモリアクセスパターンをSYCLで最適化。推論実行の効率を改善した。',
      '次世代モビリティ向けシステムで、Linuxカーネルパニックによるシステム停止と、CPU固有のボトルネックによる性能低下を調査し、OSレベルのリグレッションを解消した。',
      'コンパイラ・oneDNN・性能解析など、12回以上の企業向けトレーニングを実施。',
    ],
  },
  {
    period: '2019.01 — 2022.06',
    role: 'Computer Vision Engineer',
    company: 'Intel Microelectronics (M)',
    location: 'Penang, Malaysia',
    current: false,
    description:
      'Computer Vision・AIのPoC開発とシステム検証を担当。OpenVINOを利用した多視点物体検出や、エッジデバイス上の推論性能と信頼性の改善に取り組む。',
    highlights: [
      '6,000件以上のテストケースを備えるCI/CD検証基盤を設計。',
      '複数プラットフォームの推論ベンチマークと、CPU・GPU向け検証を整備。',
      'エンジニアのチームを率い、QA自動化とシステム設計を支援。',
    ],
  },
  {
    period: '2016.01 — 2018.12',
    role: 'Software Validation Engineer / Graduate Trainee',
    company: 'Intel Microelectronics (M)',
    location: 'Penang, Malaysia',
    current: false,
    description:
      '自律システム向けのLiDAR認識モデルと物体検出パイプラインを開発。回帰試験・検証作業の自動化と、研究成果の発表に取り組む。',
    highlights: [
      '回帰試験・検証基盤の自動化により、手作業のテスト工数を80%削減。',
    ],
  },
];

export const projects = [
  {
    number: '01',
    category: 'PERFORMANCE ENGINEERING',
    title: 'SYCL & VTune 学習リソース',
    description:
      'SYCLの基本構造とカーネル最適化のサンプル、Intel VTuneによる性能解析の手順を公開。実装と計測の両面から、並列プログラミングを学べるリソースを整備。',
    tags: ['C++', 'SYCL', 'Intel VTune'],
    links: [
      { label: 'sycl_101', href: 'https://github.com/kazukiminemura/sycl_101' },
      {
        label: 'vtune_101',
        href: 'https://github.com/kazukiminemura/vtune_101',
      },
    ],
    note: '公開リポジトリ',
  },
  {
    number: '02',
    category: 'AI INFERENCE',
    title: '音声認識ベンチマーク',
    description:
      'OpenVINO形式のWhisperモデルを対象とするCLIツール。複数モデルの準備からマイク入力による推論計測までを扱い、ウォームアップや読み込みを除いた測定に対応。',
    tags: ['Python', 'OpenVINO', 'Whisper'],
    links: [
      {
        label: 'asr_benchmark',
        href: 'https://github.com/kazukiminemura/asr_benchmark',
      },
    ],
    note: '公開リポジトリ',
  },
  {
    number: '03',
    category: 'APPLIED COMPUTER VISION',
    title: 'スマートフォンでのゴルフ解析',
    description:
      'スマートフォン撮影からPCへの動画アップロード、解析結果の表示までをつなぐアプリケーション。単眼映像とクラブの動きから弾道を推定し、推定範囲と不確かさを利用者に提示。',
    tags: ['Python', 'FastAPI', 'Computer Vision'],
    links: [],
    note: '非公開プロジェクト · 弾道は推定値',
  },
  {
    number: '04',
    category: 'HETEROGENEOUS COMPUTING',
    title: '画像処理パイプラインのSYCL移行',
    description:
      '既存のOpenVX構成を保持しながら、独立したSYCL実装を追加。色変換、フィルター、ハーフトーン処理と、ウォームアップ・複数回計測に対応したベンチマークを整備。',
    tags: ['C++', 'SYCL', 'CMake'],
    links: [],
    note: '非公開プロジェクト · GPU実行の検証状況は環境に依存',
  },
  {
    number: '05',
    category: 'DATA & VALIDATION',
    title: '時系列データの検証ツール',
    description:
      'Forex Testerの履歴データからバー・tickを抽出し、時間足集約とバックテストを行うPythonツール。未使用期間での検証や、不採用になった条件も記録し、再現可能な評価を重視。',
    tags: ['Python', 'Time series', 'Backtesting'],
    links: [
      {
        label: 'forextester_backtest',
        href: 'https://github.com/kazukiminemura/forextester_backtest',
      },
    ],
    note: '公開リポジトリ · 研究用ツール',
  },
];

export const skillGroups = [
  {
    title: 'AI & inference',
    description: '推論パイプラインの構築と最適化',
    items: ['OpenVINO', 'PyTorch', 'TensorFlow', 'vLLM', 'oneDNN'],
  },
  {
    title: 'Performance & compute',
    description: 'CPU・GPU・XPUを横断した性能改善',
    items: ['C / C++', 'SYCL', 'CUDA', 'Intel VTune', 'GDB'],
  },
  {
    title: 'Applications & validation',
    description: '利用者の操作から、自動検証まで',
    items: ['Python', 'FastAPI', 'Docker', 'Jenkins', 'Ansible', 'Linux'],
  },
];
