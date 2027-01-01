/* Promo enero 2027: 20 codigos gratuitos. Se retira el 1 de febrero de 2027. */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbzIqx_mkyLYALDEg1CAP4zegLP-QZcxFV8oRRfeUyZydyPiUsUhmicRE4BODr4P4aD5/exec'; // URL .../exec de Google Apps Script. Vacia = no se muestra nada.
  var FIN = Date.parse('2027-02-01T00:00:00+01:00');
  var box = document.getElementById('promo-easycall');
  if (!box || !API || Date.now() >= FIN) return;

  // titulo, texto, quedan, pasos, correo, boton, privacidad, enviado, agotado, invalido, error
  var T = {
    es: ['🎁 EasyCall gratis en enero', 'Regalamos 20 códigos promocionales para conseguir EasyCall sin coste.', 'Códigos libres:', 'Escribe tu correo, recibirás un código y canjéalo en Google Play antes del 31 de enero de 2027. Un código por persona.', 'Tu correo electrónico', 'Quiero mi código', 'Acepto que Alberto Barco use mi correo solo para enviarme el código y controlar que haya uno por persona. Se borrará antes del 1 de marzo de 2027. Puedo pedir el acceso o borrado en albarmun@gmail.com.', '✅ Código enviado. Revisa tu correo (también la carpeta de spam).', 'Los códigos se han agotado.', 'Revisa la dirección de correo.', 'No se ha podido enviar. Inténtalo de nuevo más tarde.'],
    eu: ['🎁 EasyCall doan urtarrilean', '20 sustapen-kode oparitzen ditugu EasyCall doan lortzeko.', 'Kode libreak:', 'Idatzi zure helbide elektronikoa, kode bat jasoko duzu; trukatu Google Play-n 2027ko urtarrilaren 31 baino lehen. Kode bat pertsonako.', 'Zure helbide elektronikoa', 'Nire kodea nahi dut', 'Onartzen dut Alberto Barcok nire helbidea kodea bidaltzeko eta pertsonako bakarra dela egiaztatzeko soilik erabiltzea. 2027ko martxoaren 1a baino lehen ezabatuko da. Datuak ikusi edo ezabatzeko: albarmun@gmail.com.', '✅ Kodea bidali dugu. Begiratu zure posta (spam karpeta ere bai).', 'Kodeak agortu dira.', 'Egiaztatu helbide elektronikoa.', 'Ezin izan da bidali. Saiatu berriro geroago.'],
    en: ['🎁 EasyCall free in January', 'We are giving away 20 promo codes to get EasyCall at no cost.', 'Codes left:', 'Enter your email, receive a code and redeem it on Google Play before 31 January 2027. One code per person.', 'Your email address', 'Get my code', 'I agree that Alberto Barco uses my email only to send me the code and to check there is one per person. It will be deleted before 1 March 2027. Access or deletion requests: albarmun@gmail.com.', '✅ Code sent. Check your email (including the spam folder).', 'All codes have been claimed.', 'Please check the email address.', 'It could not be sent. Please try again later.'],
    pt: ['🎁 EasyCall grátis em janeiro', 'Oferecemos 20 códigos promocionais para obter o EasyCall sem custos.', 'Códigos disponíveis:', 'Escreva o seu email, receba um código e resgate-o no Google Play até 31 de janeiro de 2027. Um código por pessoa.', 'O seu email', 'Quero o meu código', 'Aceito que Alberto Barco use o meu email apenas para me enviar o código e garantir um por pessoa. Será apagado antes de 1 de março de 2027. Acesso ou eliminação: albarmun@gmail.com.', '✅ Código enviado. Verifique o seu email (incluindo o spam).', 'Os códigos esgotaram.', 'Verifique o endereço de email.', 'Não foi possível enviar. Tente novamente mais tarde.'],
    de: ['🎁 EasyCall im Januar kostenlos', 'Wir verschenken 20 Aktionscodes, mit denen Sie EasyCall kostenlos erhalten.', 'Verfügbare Codes:', 'E-Mail-Adresse eingeben, Code erhalten und bis zum 31. Januar 2027 bei Google Play einlösen. Ein Code pro Person.', 'Ihre E-Mail-Adresse', 'Code anfordern', 'Ich bin einverstanden, dass Alberto Barco meine E-Mail-Adresse nur verwendet, um den Code zu senden und einen Code pro Person sicherzustellen. Sie wird vor dem 1. März 2027 gelöscht. Auskunft oder Löschung: albarmun@gmail.com.', '✅ Code gesendet. Prüfen Sie Ihr Postfach (auch den Spam-Ordner).', 'Alle Codes sind vergeben.', 'Bitte prüfen Sie die E-Mail-Adresse.', 'Senden nicht möglich. Bitte später erneut versuchen.'],
    fr: ['🎁 EasyCall gratuit en janvier', 'Nous offrons 20 codes promotionnels pour obtenir EasyCall gratuitement.', 'Codes restants :', 'Saisissez votre e-mail, recevez un code et utilisez-le sur Google Play avant le 31 janvier 2027. Un code par personne.', 'Votre adresse e-mail', 'Recevoir mon code', "J'accepte qu'Alberto Barco utilise mon e-mail uniquement pour m'envoyer le code et vérifier qu'il n'y en a qu'un par personne. Il sera supprimé avant le 1er mars 2027. Accès ou suppression : albarmun@gmail.com.", '✅ Code envoyé. Consultez votre boîte mail (et les spams).', 'Tous les codes ont été distribués.', "Vérifiez l'adresse e-mail.", "L'envoi a échoué. Réessayez plus tard."],
    zh: ['🎁 一月免费获取 EasyCall', '我们赠送 20 个兑换码，可免费获取 EasyCall。', '剩余兑换码：', '输入您的邮箱即可收到兑换码，请于 2027 年 1 月 31 日前在 Google Play 兑换。每人限一个。', '您的电子邮箱', '领取兑换码', '我同意 Alberto Barco 仅将我的邮箱用于发送兑换码并确保每人一个。邮箱将于 2027 年 3 月 1 日前删除。查询或删除请联系 albarmun@gmail.com。', '✅ 兑换码已发送，请查收邮件（包括垃圾邮件箱）。', '兑换码已领完。', '请检查邮箱地址。', '发送失败，请稍后再试。'],
    ja: ['🎁 1月はEasyCallが無料', 'EasyCallを無料で入手できるプロモーションコードを20名様にプレゼントします。', '残りのコード：', 'メールアドレスを入力するとコードが届きます。2027年1月31日までにGoogle Playで引き換えてください。お一人様1コードです。', 'メールアドレス', 'コードを受け取る', 'Alberto Barcoが、コードの送付とお一人様1コードの確認のみに私のメールアドレスを使用することに同意します。アドレスは2027年3月1日より前に削除されます。開示・削除のご依頼：albarmun@gmail.com', '✅ コードを送信しました。メール（迷惑メールフォルダも）をご確認ください。', 'コードはすべて配布終了しました。', 'メールアドレスをご確認ください。', '送信できませんでした。時間をおいて再度お試しください。']
  };
  var lang = (document.documentElement.lang || 'es').slice(0, 2);
  var t = T[lang] || T.en;

  var css = document.createElement('style');
  css.textContent = '#promo-easycall{background:#FFF3C4;border-bottom:4px solid #F5A623;padding:28px 20px;text-align:center;color:#333}' +
    '#promo-easycall h2{font-size:1.8em;color:#2c3e50;margin-bottom:8px}#promo-easycall p{max-width:720px;margin:0 auto 10px}' +
    '#promo-easycall .n{font-size:1.4em;font-weight:700}#promo-easycall input[type=email]{font-size:1.1em;padding:12px 16px;border:2px solid #ccc;border-radius:50px;width:320px;max-width:100%;margin:4px}' +
    '#promo-easycall button{font-size:1.1em;padding:12px 28px;border:0;border-radius:50px;background:#2196F3;color:#fff;cursor:pointer;margin:4px}' +
    '#promo-easycall button:disabled{opacity:.6;cursor:wait}#promo-easycall label{display:block;max-width:720px;margin:8px auto 0;font-size:.85em}' +
    '#promo-easycall .web{position:absolute;left:-9999px}#promo-easycall .msg{font-weight:600;margin-top:10px}';
  document.head.appendChild(css);

  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  var count = el('p', t[2] + ' …', 'n');
  var form = el('form');
  var email = el('input'); email.type = 'email'; email.required = true; email.name = 'email';
  email.placeholder = t[4]; email.setAttribute('aria-label', t[4]);
  var trap = el('input', '', 'web'); trap.name = 'web'; trap.tabIndex = -1; trap.autocomplete = 'off';
  var btn = el('button', t[5]);
  var label = el('label'); var ok = el('input'); ok.type = 'checkbox'; ok.required = true;
  label.appendChild(ok); label.appendChild(document.createTextNode(' ' + t[6]));
  form.append(email, trap, btn, label);
  var msg = el('p', '', 'msg'); msg.setAttribute('role', 'status');
  box.append(el('h2', t[0]), el('p', t[1]), count, el('p', t[3]), form, msg);

  function update(n) {
    if (typeof n !== 'number') return;
    count.textContent = t[2] + ' ' + n;
    if (n === 0) { form.hidden = true; if (!msg.textContent) msg.textContent = t[8]; }
  }
  fetch(API).then(function (r) { return r.json(); }).then(function (d) { update(d.remaining); })
    .catch(function () { count.hidden = true; });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    btn.disabled = true; msg.textContent = '…';
    fetch(API, { method: 'POST', body: new URLSearchParams({ email: email.value, web: trap.value, lang: lang }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        msg.textContent = d.status === 'sent' ? t[7] : d.status === 'soldout' ? t[8] : d.status === 'invalid' ? t[9] : t[10];
        if (d.status === 'sent') form.hidden = true;
        update(d.remaining);
      })
      .catch(function () { msg.textContent = t[10]; })
      .then(function () { btn.disabled = false; });
  });
})();
