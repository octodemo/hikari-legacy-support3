<?php
// Hikari SAV - Garantie Information
// Simple static page - no DB needed
// Coded by Nakamura-san on a Friday afternoon (2005/12/16)

require_once("config.php");

// Check warranty by serial number (if submitted)
$warranty_result = null;
if (isset($_POST['serial'])) {
    $serial = $_POST['serial'];
    
    // Query database for warranty info
    $sql = "SELECT * FROM product_registrations WHERE serial_number = '$serial'";
    $result = mysql_query($sql);
    
    if ($result && mysql_num_rows($result) > 0) {
        $warranty_result = mysql_fetch_assoc($result);
    } else {
        $warranty_result = "not_found";
    }
}
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>Hikari アフターサービス - 保証情報</title>
    <style>
        body { background-color: #C0C0C0; font-family: 'ＭＳ ゴシック', 'MS Gothic', 'Osaka', monospace; color: #000080; background-image: url('images/bg_tile.gif'); }
        .main-table { width: 780px; margin: 0 auto; background-color: #FFFFFF; border: 3px ridge #808080; }
        .header-cell { background: linear-gradient(to bottom, #000080, #0000CD); color: #FFFF00; text-align: center; padding: 10px; }
        .nav-bar { background-color: #000080; padding: 5px; text-align: center; }
        .nav-bar a { color: #00FFFF; text-decoration: none; font-weight: bold; padding: 5px 15px; font-size: 14px; }
        .nav-bar a:hover { color: #FFFF00; }
        .content-cell { padding: 15px; font-size: 13px; }
        .warranty-table { border: 2px solid #000080; border-collapse: collapse; width: 100%; margin: 10px 0; }
        .warranty-table td, .warranty-table th { border: 1px solid #000080; padding: 10px; }
        .warranty-table th { background-color: #000080; color: #FFFFFF; }
        .check-box { background-color: #E8FFE8; border: 2px solid #006400; padding: 15px; margin: 15px 0; }
        .check-box input[type="text"] { font-size: 14px; padding: 5px; border: 2px inset #808080; width: 250px; }
        .check-box input[type="submit"] { font-size: 14px; padding: 5px 20px; background-color: #006400; color: #FFFFFF; border: 2px outset #808080; cursor: pointer; }
        .footer-cell { background-color: #000080; color: #C0C0C0; text-align: center; padding: 10px; font-size: 10px; }
    </style>
</head>
<body>

<table class="main-table" cellpadding="0" cellspacing="0">
    <tr>
        <td class="header-cell">
            <img src="images/hikari_logo.gif" alt="HIKARI" width="150" height="50"><br>
            <h1>📋 保証情報</h1>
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

            <h2><font color="#000080">📋 ヒカリ製品 保証規定</font></h2>

            <table class="warranty-table">
                <tr>
                    <th width="30%">製品カテゴリ</th>
                    <th width="25%">保証期間</th>
                    <th>保証条件</th>
                </tr>
                <tr>
                    <td><b>📺 液晶テレビ CRYSTA</b></td>
                    <td align="center"><font size="4" color="#006400"><b>2年間</b></font></td>
                    <td>部品および工賃保証。液晶パネルは3年保証。</td>
                </tr>
                <tr>
                    <td><b>🌬️ 空気清浄機</b></td>
                    <td align="center"><font size="4" color="#006400"><b>2年間</b></font></td>
                    <td>部品および工賃保証。フィルター（消耗品）は6ヶ月保証。</td>
                </tr>
                <tr>
                    <td><b>🍳 電子レンジ</b></td>
                    <td align="center"><font size="4" color="#006400"><b>2年間</b></font></td>
                    <td>部品および工賃保証。マグネトロンは5年保証。</td>
                </tr>
                <tr>
                    <td><b>🖨️ コピー機</b></td>
                    <td align="center"><font size="4" color="#006400"><b>1年間</b></font></td>
                    <td>部品のみ保証。メンテナンス契約を推奨。</td>
                </tr>
            </table>

            <br>

            <h2><font color="#000080">⚠️ 保証対象外</font></h2>
            <ul>
                <li>誤使用または事故による損傷</li>
                <li>消耗品（フィルター、ランプ等）の所定期間経過後の故障</li>
                <li>ヒカリ認定技術者以外による修理・改造</li>
                <li>天災（地震、台風等）による損傷</li>
                <li>シリアル番号が除去または改変された製品</li>
            </ul>

            <br>

            <h2><font color="#000080">🔍 保証状況の確認</font></h2>

            <div class="check-box">
                <form method="POST" action="garantie.php">
                    <center>
                        <font size="3"><b>シリアル番号を入力してください</b></font><br><br>
                        <input type="text" name="serial" placeholder="例: SN-2005-XXXXX" value="<?php echo isset($_POST['serial']) ? $_POST['serial'] : ''; ?>">
                        <input type="submit" value="🔍 確認">
                    </center>
                </form>

                <?php if ($warranty_result === "not_found"): ?>
                    <br>
                    <center>
                        <font color="#FF0000"><b>❌ 製品が見つかりませんでした。</b></font><br>
                        <font size="2">お買い上げ時のレシートをご用意の上、<a href="contact.php">お問い合わせ</a>ください。</font>
                    </center>
                <?php elseif ($warranty_result !== null): ?>
                    <br>
                    <table width="100%" border="1" cellpadding="5" style="border-color: #006400;">
                        <tr><td><b>製品名:</b></td><td><?php echo $warranty_result['product_name']; ?></td></tr>
                        <tr><td><b>購入日:</b></td><td><?php echo $warranty_result['purchase_date']; ?></td></tr>
                        <tr><td><b>保証期限:</b></td><td><?php echo $warranty_result['warranty_end']; ?></td></tr>
                        <tr><td><b>ステータス:</b></td><td>
                            <?php 
                            if (strtotime($warranty_result['warranty_end']) > time()) {
                                echo '<font color="#006400"><b>✅ 保証期間内</b></font>';
                            } else {
                                echo '<font color="#FF0000"><b>❌ 保証期間終了</b></font>';
                            }
                            ?>
                        </td></tr>
                    </table>
                <?php endif; ?>
            </div>

            <br>

            <h2><font color="#000080">📞 部品供給期間</font></h2>
            <p>
                ヒカリは生産終了後も以下の期間、補修用部品を供給いたします：
            </p>
            <table class="warranty-table">
                <tr><th>製品カテゴリ</th><th>生産終了後の部品供給期間</th></tr>
                <tr><td>液晶テレビ</td><td>8年間</td></tr>
                <tr><td>電子レンジ／オーブン</td><td>8年間</td></tr>
                <tr><td>空気清浄機</td><td>6年間</td></tr>
                <tr><td>コピー機／プリンター</td><td>5年間（またはメンテナンス契約期間）</td></tr>
            </table>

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

</body>
</html>
