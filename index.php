<?php
// Hikari SAV - Page d'accueil
// Copyright (C) 2005 Hikari Electronics Corporation
// Maintainer: webmaster@hikari.co.jp

require_once("config.php");
$visitor_count = incrementVisitorCount();
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>★ HIKARI アフターサービス ★ ようこそ！</title>
    <style>
        body {
            background-color: #C0C0C0;
            font-family: 'ＭＳ ゴシック', 'MS Gothic', 'Osaka', monospace;
            color: #000080;
            margin: 0;
            background-image: url('images/bg_tile.gif');
        }
        .main-table {
            width: 780px;
            margin: 0 auto;
            background-color: #FFFFFF;
            border: 3px ridge #808080;
        }
        .header-cell {
            background: linear-gradient(to bottom, #000080, #0000CD);
            color: #FFFF00;
            text-align: center;
            padding: 10px;
        }
        .header-cell h1 {
            font-size: 28px;
            text-shadow: 2px 2px #000000;
            margin: 5px;
        }
        .nav-bar {
            background-color: #000080;
            padding: 5px;
            text-align: center;
        }
        .nav-bar a {
            color: #00FFFF;
            text-decoration: none;
            font-weight: bold;
            padding: 5px 15px;
            font-size: 14px;
        }
        .nav-bar a:hover {
            color: #FFFF00;
            text-decoration: underline;
        }
        .content-cell {
            padding: 15px;
            font-size: 13px;
        }
        .info-table {
            border: 2px solid #000080;
            border-collapse: collapse;
            width: 100%;
            margin: 10px 0;
        }
        .info-table td, .info-table th {
            border: 1px solid #000080;
            padding: 8px;
        }
        .info-table th {
            background-color: #000080;
            color: #FFFFFF;
            font-size: 14px;
        }
        .blink {
            animation: blink-animation 1s steps(5, start) infinite;
        }
        @keyframes blink-animation {
            to { visibility: hidden; }
        }
        .footer-cell {
            background-color: #000080;
            color: #C0C0C0;
            text-align: center;
            padding: 10px;
            font-size: 10px;
        }
        .sidebar {
            background-color: #E8E8E8;
            border-left: 2px groove #808080;
            padding: 10px;
            font-size: 12px;
            vertical-align: top;
            width: 200px;
        }
        .sidebar h3 {
            color: #800000;
            font-size: 14px;
            border-bottom: 1px dashed #800000;
        }
        .counter {
            background-color: #000000;
            color: #00FF00;
            font-family: 'Courier New', monospace;
            padding: 3px 8px;
            font-size: 16px;
            border: 2px inset #808080;
            display: inline-block;
        }
        marquee {
            color: #FF0000;
            font-weight: bold;
            font-size: 16px;
        }
        hr {
            border: none;
            height: 3px;
            background: url('images/rainbow_hr.gif') repeat-x;
        }
        .new-icon {
            color: #FF0000;
            font-weight: bold;
            font-size: 10px;
            animation: blink-animation 1s steps(5, start) infinite;
        }
    </style>
</head>
<body>

<table class="main-table" cellpadding="0" cellspacing="0">
    <!-- Header -->
    <tr>
        <td colspan="2" class="header-cell">
            <img src="images/hikari_logo.gif" alt="HIKARI" width="150" height="50"><br>
            <h1>★ アフターサービス ★</h1>
            <font size="2">Hikari After-Sales Support</font>
        </td>
    </tr>

    <!-- Marquee -->
    <tr>
        <td colspan="2" style="background-color: #FFFFCC; padding: 5px;">
            <marquee behavior="scroll" direction="left" scrollamount="3">
                ★ ヒカリ アフターサービスへようこそ！ ★ 月曜日〜金曜日、技術スタッフが対応いたします ★ 
                新製品情報はこちら ★ 新着：ピュアブリーズ空気清浄機のサポート開始！ ★
            </marquee>
        </td>
    </tr>

    <!-- Navigation -->
    <tr>
        <td colspan="2" class="nav-bar">
            <a href="index.php">🏠 ホーム</a> | 
            <a href="faq.php">❓ よくあるご質問</a> | 
            <a href="contact.php">✉️ お問い合わせ</a> | 
            <a href="pieces.php">🔧 部品カタログ</a> |
            <a href="garantie.php">📋 保証情報</a>
        </td>
    </tr>

    <!-- Main content -->
    <tr>
        <!-- Content area -->
        <td class="content-cell" valign="top">
            
            <center>
                <img src="images/welcome.gif" alt="ようこそ" width="200" height="30">
            </center>

            <hr>

            <h2><font color="#000080">📞 お問い合わせ</font></h2>

            <table class="info-table">
                <tr>
                    <th colspan="2">お客様相談窓口</th>
                </tr>
                <tr>
                    <td width="40%"><b>電話番号：</b></td>
                    <td>
                        <font size="4" color="#FF0000"><b>0120-XX-XXXX</b></font>
                        <br><font size="1">（通話料無料）</font>
                    </td>
                </tr>
                <tr>
                    <td><b>受付時間：</b></td>
                    <td>
                        月曜日〜金曜日：9:00〜18:30<br>
                        土曜日：9:00〜17:30<br>
                        <font size="1" color="#FF0000">※ 日曜・祝日は休業</font>
                    </td>
                </tr>
                <tr>
                    <td><b>メール：</b></td>
                    <td>
                        <a href="mailto:helpdesk@hikari-sav.co.jp">helpdesk@hikari-sav.co.jp</a>
                    </td>
                </tr>
                <tr>
                    <td><b>FAX：</b></td>
                    <td>03-XXXX-XXXX</td>
                </tr>
            </table>

            <br>

            <h2><font color="#000080">📋 サービス内容</font></h2>
            <ul>
                <li>CRYSTA液晶テレビの修理</li>
                <li>ピュアブリーズ空気清浄機のメンテナンス <span class="new-icon">NEW!</span></li>
                <li>電子レンジ・オーブンの修理</li>
                <li>プリンター・コピー機のサービス</li>
                <li>全モデルの部品販売</li>
            </ul>

            <hr>

            <h2><font color="#000080">📢 お知らせ</font></h2>
            <table width="100%" border="0" cellpadding="3">
                <tr>
                    <td width="100"><font size="2" color="#808080">2006年03月15日</font></td>
                    <td><a href="#">エクスプレス修理サービス開始</a> <span class="new-icon">NEW!</span></td>
                </tr>
                <tr>
                    <td><font size="2" color="#808080">2006年02月28日</font></td>
                    <td><a href="#">部品カタログを更新しました</a></td>
                </tr>
                <tr>
                    <td><font size="2" color="#808080">2006年01月10日</font></td>
                    <td><a href="#">年末年始の営業時間のお知らせ</a></td>
                </tr>
                <tr>
                    <td><font size="2" color="#808080">2005年11月20日</font></td>
                    <td><a href="#">ピュアブリーズサポート開始</a></td>
                </tr>
            </table>

        </td>

        <!-- Sidebar -->
        <td class="sidebar">
            <h3>🔗 関連リンク</h3>
            <ul style="padding-left: 15px;">
                <li><a href="http://www.hikari.co.jp">ヒカリ公式サイト</a></li>
                <li><a href="http://www.hikari.eu">ヒカリヨーロッパ</a></li>
                <li><a href="#">取扱説明書</a></li>
                <li><a href="#">製品登録</a></li>
            </ul>

            <h3>📊 アクセスカウンター</h3>
            <center>
                <font size="1">あなたは</font><br>
                <span class="counter"><?php echo str_pad($visitor_count, 6, "0", STR_PAD_LEFT); ?></span>
                <font size="1">人目の訪問者です</font>
                <br><br>
                <img src="images/under_construction.gif" alt="工事中" width="100">
                <br>
                <font size="1" color="#FF0000">
                    <b>ただいま改善中！</b>
                </font>
            </center>

            <h3>🕐 営業時間</h3>
            <font size="2">
                月〜金: 9:00〜18:30<br>
                土: 9:00〜17:30<br>
                日・祝: <font color="red">休業</font>
            </font>

            <br><br>
            <center>
                <img src="images/email_anim.gif" alt="メール" width="50">
                <br>
                <a href="contact.php"><font size="2">お問い合わせはこちら！</font></a>
            </center>

            <br>
            <center>
                <font size="1" color="#808080">
                    最終更新日：<br>
                    <?php echo japanese_date(time()); ?>
                </font>
            </center>
        </td>
    </tr>

    <!-- Footer -->
    <tr>
        <td colspan="2" class="footer-cell">
            <font size="1">
                Copyright &copy; 2005-2006 Hikari Corporation. All Rights Reserved.<br>
                このサイトはHikari株式会社が運営しています。<br>
                推奨ブラウザ: Internet Explorer 6.0 | 推奨解像度: 800x600<br>
                <img src="images/ie_logo.gif" alt="IE推奨" width="80" height="15">
                <img src="images/netscape_logo.gif" alt="Netscape対応" width="80" height="15">
            </font>
        </td>
    </tr>
</table>

<br>

</body>
</html>
