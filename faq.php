<?php
// Hikari After-Sales - FAQ page (Japanese)
// WARNING: DO NOT MODIFY - Last working version by Suzuki-san 2005/08/12
// TODO: maybe use a database someday...

require_once("config.php");

// FAQ data - hardcoded because the database migration never happened
$faqs = array(
    array(
        "category" => "テレビ",
        "question" => "CRYSTAテレビの電源が入らないのですが、どうすればよいですか？",
        "answer" => "まず電源コードがしっかり接続されているかご確認ください。テレビのコンセントを30秒間抜いてから再度差し込んでみてください。それでも改善しない場合は、お客様相談窓口（0120-001-251）までお電話ください。"
    ),
    array(
        "category" => "テレビ",
        "question" => "CRYSTAの画面解像度を変更するにはどうすればよいですか？",
        "answer" => "リモコンのMENUボタンを押し、設定 ＞ 画面設定 ＞ 解像度の順に選択してください。ご希望の解像度を選択してください（LC-32/40/46シリーズは1080p推奨）。"
    ),
    array(
        "category" => "テレビ",
        "question" => "CRYSTAに「信号がありません」と表示されます。どうすればよいですか？",
        "answer" => "HDMI/D端子ケーブルがしっかり接続されているかご確認ください。リモコンの入力切替ボタンで正しい入力が選択されているかご確認ください。可能であれば別のケーブルもお試しください。"
    ),
    array(
        "category" => "空気清浄機",
        "question" => "ピュアブリーズのフィルターはいつ交換すればよいですか？",
        "answer" => "HEPAフィルターは通常使用（1日約8時間）で約2年ごとに交換が必要です。脱臭フィルターは水洗いで最大5回まで再利用可能です。交換用フィルターの型番：FZ-Y30SFE。"
    ),
    array(
        "category" => "空気清浄機",
        "question" => "空気清浄機から異音がします",
        "answer" => "異音はフィルターの目詰まりが原因の場合があります。フィルターを取り外して清掃してください。異音が続く場合は、吸気口に異物がないかご確認ください。改善しない場合はアフターサービスまでご連絡ください。"
    ),
    array(
        "category" => "電子レンジ",
        "question" => "ヒカリの電子レンジが温まらなくなりました",
        "answer" => "【重要】電子レンジの修理は絶対にご自身で行わないでください！コンデンサに致命的な高電圧が残っている場合があります。直ちにお客様相談窓口（0120-001-251）までお電話ください。"
    ),
    array(
        "category" => "電子レンジ",
        "question" => "電子レンジのターンテーブルが回らなくなりました",
        "answer" => "ターンテーブルが回転台座に正しくセットされているかご確認ください。回転台座とローラーリングを清掃してください。交換部品（ターンテーブル＋ローラーリング）は部品カタログからご注文いただけます。"
    ),
    array(
        "category" => "コピー機",
        "question" => "ヒカリのコピー機で紙詰まりが頻繁に発生します",
        "answer" => "1) 用紙トレイの用紙をすべて取り出してください。2) 紙片が挟まっていないかご確認ください。3) 用紙をよくさばいてからセットし直してください。4) 用紙の坪量が適切か（60～90g/m²）ご確認ください。5) 給紙ローラーを湿らせた布で清掃してください。"
    ),
    array(
        "category" => "一般",
        "question" => "ヒカリ製品の型番はどこで確認できますか？",
        "answer" => "製品の型番は本体の背面または底面のラベルに記載されています。通常、アルファベット2～3文字の後に数字が続く形式です（例：LC-32LE600E、FU-Y30EU、R-642BKW）。"
    ),
    array(
        "category" => "一般",
        "question" => "保証期間はまだ有効ですか？",
        "answer" => "ヒカリの標準保証期間はご購入日から2年間です。保証状況の確認には購入時のレシートまたは保証書をご用意の上、お問い合わせください。消耗部品（フィルター、ランプ等）の保証期間は6ヶ月です。"
    )
);

// Search functionality - basic string matching
$search_query = "";
$filtered_faqs = $faqs;
if (isset($_GET['q']) && $_GET['q'] != "") {
    $search_query = $_GET['q'];
    $filtered_faqs = array();
    foreach ($faqs as $faq) {
        // Simple search - no sanitization needed right? It's just a search...
        if (stripos($faq['question'], $search_query) !== false || 
            stripos($faq['answer'], $search_query) !== false ||
            stripos($faq['category'], $search_query) !== false) {
            $filtered_faqs[] = $faq;
        }
    }
}
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>Hikari アフターサービス - よくあるご質問</title>
    <style>
        body { background-color: #C0C0C0; font-family: 'ＭＳ ゴシック', 'MS Gothic', 'Osaka', monospace; color: #000080; background-image: url('images/bg_tile.gif'); }
        .main-table { width: 780px; margin: 0 auto; background-color: #FFFFFF; border: 3px ridge #808080; }
        .header-cell { background: linear-gradient(to bottom, #000080, #0000CD); color: #FFFF00; text-align: center; padding: 10px; }
        .nav-bar { background-color: #000080; padding: 5px; text-align: center; }
        .nav-bar a { color: #00FFFF; text-decoration: none; font-weight: bold; padding: 5px 15px; font-size: 14px; }
        .nav-bar a:hover { color: #FFFF00; }
        .content-cell { padding: 15px; font-size: 13px; }
        .faq-category { background-color: #000080; color: #FFFFFF; padding: 8px; font-size: 16px; margin: 15px 0 5px 0; }
        .faq-question { background-color: #E0E0FF; padding: 10px; margin: 5px 0 0 0; cursor: pointer; border: 1px solid #808080; font-weight: bold; }
        .faq-answer { background-color: #F5F5FF; padding: 10px; margin: 0 0 5px 0; border: 1px solid #808080; border-top: none; }
        .search-box { text-align: center; padding: 15px; background-color: #FFFFCC; border: 2px dashed #FFD700; margin-bottom: 15px; }
        .search-box input[type="text"] { font-size: 14px; padding: 5px; width: 300px; border: 2px inset #808080; }
        .search-box input[type="submit"] { font-size: 14px; padding: 5px 20px; background-color: #000080; color: #FFFFFF; border: 2px outset #808080; cursor: pointer; }
        .footer-cell { background-color: #000080; color: #C0C0C0; text-align: center; padding: 10px; font-size: 10px; }
    </style>
</head>
<body>

<table class="main-table" cellpadding="0" cellspacing="0">
    <tr>
        <td class="header-cell">
            <img src="images/hikari_logo.gif" alt="HIKARI" width="150" height="50"><br>
            <h1>❓ FAQ - よくあるご質問</h1>
        </td>
    </tr>
    <tr>
        <td class="nav-bar">
            <a href="index.php">🏠 ホーム</a> | 
            <a href="faq.php">❓ よくあるご質問</a> | 
            <a href="contact.php">✉️ お問い合わせ</a> | 
            <a href="pieces.php">🔧 部品カタログ</a> |
            <a href="garantie.php">📋 保証情報</a>
        </td>
    </tr>
    <tr>
        <td class="content-cell">
            <!-- Search Box -->
            <div class="search-box">
                <form method="GET" action="faq.php">
                    <img src="images/search_icon.gif" alt="Search" width="20" height="20">
                    <font size="3"><b>FAQ検索：</b></font><br><br>
                    <input type="text" name="q" value="<?php echo $search_query; ?>">
                    <input type="submit" value="🔍 検索">
                </form>
            </div>

            <?php if ($search_query != ""): ?>
                <p><font color="#808080">
                    検索結果：「<b><?php echo $search_query; ?></b>」
                    <?php echo count($filtered_faqs); ?> 件見つかりました
                </font></p>
            <?php endif; ?>

            <?php
            $current_category = "";
            foreach ($filtered_faqs as $index => $faq):
                if ($faq['category'] != $current_category):
                    $current_category = $faq['category'];
            ?>
                    <div class="faq-category">
                        📁 <?php echo $current_category; ?>
                    </div>
            <?php endif; ?>

                <div class="faq-question" onclick="toggle('answer_<?php echo $index; ?>')">
                    <font color="#000080">Q: <?php echo $faq['question']; ?></font>
                </div>
                <div class="faq-answer" id="answer_<?php echo $index; ?>" style="display:none;">
                    <font color="#333333">A: <?php echo $faq['answer']; ?></font>
                </div>

            <?php endforeach; ?>

            <?php if (count($filtered_faqs) == 0): ?>
                <center>
                    <br><br>
                    <img src="images/sad_face.gif" alt="Not found" width="50">
                    <p><font size="3" color="#FF0000">該当する質問が見つかりませんでした</font></p>
                    <p>お客様相談窓口にお電話ください：<b>0120-001-251</b></p>
                    <br><br>
                </center>
            <?php endif; ?>

            <br>
            <center>
                <font size="2" color="#808080">
                    こちらのFAQで解決しない場合は、お気軽に<a href="contact.php">お問い合わせください</a>。
                </font>
            </center>
        </td>
    </tr>
    <tr>
        <td class="footer-cell">
            <font size="1">
                Copyright &copy; 2005-2006 Hikari Corporation. All Rights Reserved.<br>
                推奨ブラウザ: Internet Explorer 6.0 | 推奨解像度: 800x600
            </font>
        </td>
    </tr>
</table>

<script language="JavaScript">
<!--
// Toggle FAQ answers - compatible with IE5.5+
function toggle(id) {
    var element = document.getElementById(id);
    if (element.style.display == "none") {
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}
//-->
</script>

</body>
</html>
