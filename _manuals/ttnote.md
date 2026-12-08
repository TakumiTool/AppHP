---
# ---- アプリの情報 ----
title: TT_Note
page_title: TT_Note 使い方マニュアル
order: 2                                   # 一覧での並び順
category: 現場メモ
icon: /assets/apps/ttnote-icon.png
device: tablet                             # GIF の枠：tablet（横長 4:3）/ phone（縦長）
support: /ttNote_HP.html
store: https://apps.apple.com/jp/app/tt-note/id6825391427
description: 写真・PDF・CAD データを下図に、ペン・図形・寸法・カウンターで手書き記録。PDF で出力・共有するまでの使い方です。

# ---- マニュアル本文 ----
# 機能を足すときは features に 1 件追加する。
#   gif     : assets/manual/ttnote/ に置いた GIF のパス（空なら「GIF 準備中」と表示）
#   steps   : 手順（Markdown 可）
#   tip     : ワンポイント（省略可）
sections:
  - id: start
    en: GETTING STARTED
    title: はじめに
    features:
      - title: ノートを作成する
        gif: ""
        description: 現場ごと・図面ごとにノートを作成して記録をまとめます。
        steps:
          - ノート一覧で **＋** をタップします。
          - ノートの名前を入力して作成します。
          - 作成したノートをタップすると編集画面が開きます。
        tip: 「現場名＋日付」のように名前を付けておくと、あとから探しやすくなります。

      - title: 下図を読み込む（写真・PDF・CAD）
        gif: ""
        description: 写真・PDF・CAD データを下図として読み込み、その上に書き込めます。
        steps:
          - 編集画面で **下図の読み込み** をタップします。
          - 「写真」「PDF」「CAD データ」から読み込む元を選びます。
          - ファイルを選ぶと、下図として表示されます。
        tip: 複数ページの PDF は、ページを選んで読み込めます。

  - id: draw
    en: DRAWING
    title: 書き込む
    description: ツールバーから道具を選んで、下図に現場の情報を書き込みます。
    features:
      - title: ペンで手書きする
        gif: ""
        description: Apple Pencil や指で、自由に書き込めます。色や太さも変えられます。
        steps:
          - ツールバーの **ペン** を選びます。
          - 色と太さを選びます。
          - 下図の上をなぞって書き込みます。
        tip: 書き間違えたら、取り消しボタンや消しゴムで元に戻せます。

      - title: 図形を描く
        gif: ""
        description: 四角・丸・線・矢印などの図形を、きれいな形で描けます。
        steps:
          - ツールバーの **図形** を選び、描きたい形を選びます。
          - 下図の上をドラッグして図形を描きます。
          - 描いた図形はタップして選び、移動や大きさの変更ができます。

      - title: 寸法を入れる
        gif: ""
        description: 2 点を指定して寸法線を引き、寸法値を書き込めます。
        steps:
          - ツールバーの **寸法** を選びます。
          - 寸法の始点から終点までドラッグします。
          - 寸法値を入力して確定します。

      - title: カウンターで数える
        gif: ""
        description: タップした場所に番号付きのマークを置いて、数を数えられます。器具や開口などの数量確認に便利です。
        steps:
          - ツールバーの **カウンター** を選びます。
          - 数えたい箇所を順にタップします。タップするたびに番号が増えます。
          - 合計数は画面に表示されます。

      - title: 写真を貼り付ける
        gif: ""
        description: その場で撮った写真や、写真ライブラリの写真をノートに貼り付けられます。
        steps:
          - ツールバーの **写真** を選びます。
          - 「撮影する」または「ライブラリから選ぶ」を選びます。
          - 貼り付けた写真は、移動や大きさの変更ができます。

  - id: export
    en: EXPORT
    title: 出力・共有
    features:
      - title: PDF で出力・共有する
        gif: ""
        description: 書き込んだノートを PDF にして、印刷やメール・クラウドで共有できます。
        steps:
          - 編集画面で **共有** をタップします。
          - "**PDF で出力** を選びます。"
          - 共有先（メール・ファイル・AirDrop など）を選びます。
        tip: 出力した PDF は下図と書き込みが一枚にまとまるので、ほかのアプリでもそのまま開けます。
---
