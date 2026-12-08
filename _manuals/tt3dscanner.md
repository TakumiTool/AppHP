---
# ---- アプリの情報 ----
title: TT_3D Scanner
page_title: TT_3D Scanner 使い方マニュアル
order: 1                                   # 一覧での並び順
category: 3D スキャン
icon: /assets/apps/tt3dscanner-icon.png
device: phone                              # GIF の枠：tablet（横長 4:3）/ phone（縦長）
support: /ttAr_HP.html
store: https://apps.apple.com/us/app/tt-3d-scanner/id6792498240
description: LiDAR で空間や構造物を 3D スキャンし、IFC 形式で出力して CAD ソフトへ連携するまでの使い方です。

# ---- マニュアル本文 ----
# 機能を足すときは features に 1 件追加する。
#   gif     : assets/manual/tt3dscanner/ に置いた GIF のパス（空なら「GIF 準備中」と表示）
#   steps   : 手順（Markdown 可）
#   tip     : ワンポイント（省略可）
sections:
  - id: start
    en: GETTING STARTED
    title: はじめに
    features:
      - title: 対応機種とカメラの許可
        gif: ""
        description: 3D スキャンには **LiDAR スキャナを搭載した iPhone / iPad**（Pro モデルなど）が必要です。
        steps:
          - アプリを起動します。
          - カメラへのアクセスを求められたら **許可** をタップします。
        tip: 許可しなかった場合は、iPhone の「設定」→「TT_3D Scanner」からカメラをオンにできます。

  - id: scan
    en: SCANNING
    title: スキャンする
    features:
      - title: 空間をスキャンする
        gif: ""
        description: 端末をゆっくり動かして、部屋や構造物をスキャンします。スキャン済みの部分は画面上に表示されます。
        steps:
          - "**スキャン開始** をタップします。"
          - 端末を対象に向けたまま、ゆっくり歩いて全体を映します。
          - 映し終わったら **完了** をタップします。
        tip: 速く動かしたり暗い場所で使うと精度が落ちます。明るい場所で、ゆっくり動かすのがコツです。

      - title: スキャン結果を確認する
        gif: ""
        description: できあがった 3D モデルを、回転・拡大して確認できます。
        steps:
          - 1 本指でドラッグして回転します。
          - 2 本指でピンチして拡大・縮小します。
          - 足りない部分があれば、もう一度スキャンし直します。

  - id: export
    en: EXPORT
    title: 出力・連携
    features:
      - title: IFC 形式で出力する
        gif: ""
        description: スキャンした 3D データを、BIM 標準の IFC 形式で出力します。
        steps:
          - スキャン結果の画面で **共有** をタップします。
          - "**IFC で出力** を選びます。"
          - 保存先や共有先（ファイル・メール・AirDrop など）を選びます。

      - title: CAD ソフトで開く
        gif: ""
        description: 出力した IFC ファイルは、IFC に対応した各種 CAD・BIM ソフトで読み込めます。
        steps:
          - IFC ファイルをパソコンに送ります。
          - CAD・BIM ソフトの「読み込み」「インポート」から IFC ファイルを開きます。
        tip: 施工や設計に使うときは、必ず実測で寸法を確認してください。
---
