(function () {
  'use strict';
  var C = window.CONFIG, H = window.HINOS, PR = window.PRODUTOS, $ = function (id) { return document.getElementById(id); };
  var brl = function (v) { return (Math.round(v * 100) / 100).toFixed(2).replace('.', ','); };
  var pad = function (n) { return String(n).padStart(3, '0'); };
  var titulo = function (n) { return H[n] || ('Hino ' + pad(n)); };
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var por = {}; PR.forEach(function (p) { por[p.id] = p; });
  var KEY = 'hinario5_pedido_v2', comp = [], av = [], atual = PR[0].id;
  var txt = function (sel, v) { document.querySelectorAll(sel).forEach(function (e) { e.textContent = v; }); };
  var packs = C.packs.slice().sort(function (a, b) { return a.qtd - b.qtd; });
  txt('[data-total]', C.totalHinos); txt('[data-nprod]', PR.length);
  txt('[data-min-av]', brl(Math.min.apply(0, PR.map(function (p) { return p.avulso; }))));
  txt('[data-min-co]', brl(Math.min.apply(0, PR.map(function (p) { return p.completo; }))));
  packs.forEach(function (k, i) { txt('[data-desc="' + i + '"]', Math.round(k.desconto * 100) + '%'); });
  $('pixChave').textContent = C.pix.chave; $('pixNome').textContent = C.pix.nome ? 'Favorecido: ' + C.pix.nome : '';
  var tt; function toast(m) { var t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, 2200); }

  /* lightbox e modal */
  var lb = $('lightbox');
  function abrirLb(src, cap) { $('lbImg').src = src; $('lbImg').alt = cap; $('lbCap').textContent = cap; lb.hidden = false; $('lbClose').focus(); }
  function fecharLb() { lb.hidden = true; }
  $('lbClose').addEventListener('click', fecharLb); lb.addEventListener('click', function (e) { if (e.target === lb) fecharLb(); });
  var md = $('modal'), mId;
  function galeria(box, lista, pre) {
    box.innerHTML = '';
    lista.forEach(function (v) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'peek-i'; b.innerHTML = '<img loading="lazy" alt=""><span></span>';
      b.querySelector('img').src = v.img; b.querySelector('img').alt = pre + v.legenda; b.querySelector('span').textContent = v.legenda;
      b.addEventListener('click', function () { abrirLb(v.img, pre + v.legenda); }); box.appendChild(b);
    });
  }
  function abrirModal(id) {
    var p = por[id]; mId = id;
    $('mTit').textContent = p.nome; $('mSub').textContent = p.desc + ' · ' + p.paginas.toLocaleString('pt-BR') + ' páginas no completo';
    $('mAvPr').textContent = '· R$ ' + brl(p.avulso) + ' por hino'; $('mCoPr').textContent = '· R$ ' + brl(p.completo) + ' (' + C.totalHinos + ' hinos)';
    galeria($('mAv'), p.avulsas.map(function (a) { return { img: a.img, legenda: 'Hino ' + pad(a.n) + ' · ' + titulo(a.n) }; }), p.nome + ': ');
    galeria($('mCo'), p.completoPrevias, p.nome + ' completo: ');
    atualizaModal(); md.hidden = false; document.body.style.overflow = 'hidden';
  }
  function atualizaModal() { $('mAddCo').textContent = comp.indexOf(mId) < 0 ? 'Adicionar completo · R$ ' + brl(por[mId].completo) : '✓ Completo no pedido'; }
  function fecharModal() { md.hidden = true; document.body.style.overflow = ''; }
  $('mClose').addEventListener('click', fecharModal); md.addEventListener('click', function (e) { if (e.target === md) fecharModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) fecharLb(); else fecharModal(); } });
  $('mAddCo').addEventListener('click', function () { alternaCompleto(mId); });
  $('mAddAv').addEventListener('click', function () { atual = mId; $('selProd').value = mId; render(); fecharModal(); $('avulso').scrollIntoView({ behavior: 'smooth' }); $('busca').focus({ preventScroll: true }); });

  /* mosaico + catálogo */
  var mos = $('mosaico'); ['piano', 'violino', 'fingerstyle', 'sax-alto', 'flauta-transversal', 'trompete'].forEach(function (id) {
    var i = document.createElement('img'); i.src = por[id].capa; i.alt = 'Capa do hinário para ' + por[id].nome; mos.appendChild(i);
  });
  var grade = $('grade'), cards = {};
  PR.forEach(function (p) {
    var el = document.createElement('article'); el.className = 'pcard prod';
    el.innerHTML = '<button class="thumb" type="button"><img loading="lazy" alt=""><span class="zoom">Ver prévias</span></button><div class="meta"><span class="num"></span><h4></h4><p class="autor"></p><div class="tags"></div></div><div class="foot"><span class="pr"><small>R$</small> <span class="v"></span> <small>completo</small></span><div class="acts"><button class="btn btn-ghost pv" type="button">Ver prévias</button><button class="btn btn-gold add" type="button"></button></div></div>';
    el.querySelector('img').src = p.capa; el.querySelector('img').alt = 'Capa do hinário para ' + p.nome;
    el.querySelector('.num').textContent = C.totalHinos + ' HINOS · ' + p.paginas.toLocaleString('pt-BR') + ' PÁGINAS';
    el.querySelector('h4').textContent = p.nome; el.querySelector('.autor').textContent = p.desc;
    ['Avulso R$ ' + brl(p.avulso) + ' por hino'].forEach(function (t) { var s = document.createElement('span'); s.className = 'tg'; s.textContent = t; el.querySelector('.tags').appendChild(s); });
    el.querySelector('.v').textContent = brl(p.completo);
    el.querySelector('.thumb').addEventListener('click', function () { abrirModal(p.id); });
    el.querySelector('.pv').addEventListener('click', function () { abrirModal(p.id); });
    el.querySelector('.add').addEventListener('click', function () { alternaCompleto(p.id); });
    el._busca = norm(p.nome + ' ' + p.desc + ' ' + p.id); cards[p.id] = el; grade.appendChild(el);
  });
  $('filtro').addEventListener('input', function () {
    var q = norm(this.value.trim()), n = 0;
    PR.forEach(function (p) { var ok = !q || cards[p.id]._busca.indexOf(q) >= 0; cards[p.id].hidden = !ok; if (ok) n++; });
    $('semResultado').hidden = n > 0;
  });

  /* packs e lista de completos */
  function menores(q) { return PR.map(function (p) { return p.completo; }).sort(function (a, b) { return a - b; }).slice(0, q).reduce(function (s, v) { return s + v; }, 0); }
  packs.forEach(function (k) {
    var s = menores(k.qtd), d = document.createElement('div'); d.className = 'pack reveal';
    d.innerHTML = '<h3>Pack ' + k.qtd + ' hinários</h3><span class="off">−' + Math.round(k.desconto * 100) + '%</span><p>Escolha ' + (k.qtd === packs[packs.length - 1].qtd ? 'ao menos ' : '') + k.qtd + ' hinários completos, de instrumentos diferentes se quiser.</p><p>Por exemplo, os ' + k.qtd + ' mais em conta: <b>R$ ' + brl(s * (1 - k.desconto)) + '</b> <s>R$ ' + brl(s) + '</s></p>';
    $('packs').appendChild(d);
  });
  var lc = $('listaCompletos');
  PR.forEach(function (p) {
    var li = document.createElement('li'); li.id = 'pk-' + p.id;
    li.innerHTML = '<label><input type="checkbox"><img alt="" loading="lazy"><span class="nm"></span></label><span class="pv"></span><button class="vp" type="button">prévias</button>';
    li.querySelector('img').src = p.capa; li.querySelector('.nm').innerHTML = '<b></b><small></small>';
    li.querySelector('b').textContent = p.nome; li.querySelector('small').textContent = p.desc; li.querySelector('.pv').textContent = 'R$ ' + brl(p.completo);
    li.querySelector('input').addEventListener('change', function () { alternaCompleto(p.id); });
    li.querySelector('.vp').addEventListener('click', function () { abrirModal(p.id); }); lc.appendChild(li);
  });
  var sel = $('selProd'); PR.forEach(function (p) { var o = document.createElement('option'); o.value = p.id; o.textContent = p.nome; sel.appendChild(o); });
  sel.addEventListener('change', function () { atual = sel.value; render(); });

  /* pedido */
  try { var s = JSON.parse(localStorage.getItem(KEY) || '{}'); comp = (s.c || []).filter(function (i) { return por[i]; }); av = (s.a || []).filter(function (x) { return por[x.p] && x.n >= 1 && x.n <= C.totalHinos; }); } catch (e) {}
  function alternaCompleto(id) { var i = comp.indexOf(id); if (i < 0) { comp.push(id); toast('Completo adicionado: ' + por[id].nome); } else comp.splice(i, 1); render(); }
  function desconto() { var d = 0; packs.forEach(function (k) { if (comp.length >= k.qtd) d = k.desconto; }); return d; }
  function calc() {
    var sc = comp.reduce(function (s, i) { return s + por[i].completo; }, 0), d = desconto(), sa = av.reduce(function (s, x) { return s + por[x.p].avulso; }, 0);
    return { sc: sc, d: d, desc: sc * d, sa: sa, total: sc * (1 - d) + sa };
  }
  function render() {
    var c = calc(), L = $('linhas'); L.innerHTML = '';
    function ln(t, v, rm) {
      var d = document.createElement('div'); d.className = 'ln'; d.innerHTML = '<span></span><span></span>'; d.children[0].textContent = t; d.children[1].textContent = v;
      if (rm) { var b = document.createElement('button'); b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', 'Remover'); b.addEventListener('click', rm); d.children[1].appendChild(b); } L.appendChild(d);
    }
    comp.slice().sort().forEach(function (id) { ln('Completo · ' + por[id].nome, 'R$ ' + brl(por[id].completo), function () { alternaCompleto(id); }); });
    if (c.d) ln('Desconto pack (−' + Math.round(c.d * 100) + '%)', '− R$ ' + brl(c.desc));
    PR.forEach(function (p) {
      var ns = av.filter(function (x) { return x.p === p.id; }).map(function (x) { return x.n; }).sort(function (a, b) { return a - b; });
      if (ns.length) ln(p.nome + ' · hinos ' + ns.map(pad).join(', '), ns.length + ' × R$ ' + brl(p.avulso) + ' = R$ ' + brl(ns.length * p.avulso), function () { av = av.filter(function (x) { return x.p !== p.id; }); render(); });
    });
    var n = comp.length + av.length;
    $('vazio').hidden = n > 0; $('totalBox').hidden = n === 0; $('btnPedido').disabled = n === 0; $('btnLimpar').hidden = n === 0;
    $('total').textContent = brl(c.total);
    $('descTxt').textContent = c.d ? 'Você economiza R$ ' + brl(c.desc) : 'Total';
    var prox = packs.filter(function (k) { return comp.length < k.qtd; })[0];
    $('packInfo').textContent = prox ? (comp.length ? 'Faltam ' + (prox.qtd - comp.length) + ' hinário(s) para o Pack ' + prox.qtd + ' (−' + Math.round(prox.desconto * 100) + '%).' : 'Marque ' + packs[0].qtd + ' ou mais e ganhe desconto automático.') : 'Desconto máximo aplicado (−' + Math.round(c.d * 100) + '%).';
    PR.forEach(function (p) {
      var on = comp.indexOf(p.id) >= 0, li = $('pk-' + p.id); li.classList.toggle('on', on); li.querySelector('input').checked = on;
      var b = cards[p.id].querySelector('.add'); cards[p.id].classList.toggle('no-carrinho', on);
      b.textContent = on ? '✓ No pedido' : 'Comprar completo'; b.classList.toggle('btn-done', on); b.classList.toggle('btn-gold', !on);
    });
    var pa = por[atual]; $('precoAv').textContent = brl(pa.avulso);
    $('dicaCompleto').textContent = 'Dica: a partir de ' + Math.ceil(pa.completo / pa.avulso) + ' hinos avulsos já compensa levar o hinário completo (R$ ' + brl(pa.completo) + ').';
    if (!md.hidden) atualizaModal();
    try { localStorage.setItem(KEY, JSON.stringify({ c: comp, a: av })); } catch (e) {}
    fabCheck();
  }
  function erro(m) { $('erroBusca').textContent = m; $('erroBusca').hidden = !m; }
  function adicionar(n) {
    if (!(n >= 1 && n <= C.totalHinos)) return erro('Digite um número de 1 a ' + C.totalHinos + '.');
    if (av.some(function (x) { return x.p === atual && x.n === n; })) return erro('O hino ' + pad(n) + ' já está no pedido para ' + por[atual].nome + '.');
    av.push({ p: atual, n: n }); erro(''); fechaRes(); $('busca').value = ''; render(); toast('Hino ' + pad(n) + ' · ' + por[atual].nome);
  }
  var res = $('resultados'), inp = $('busca');
  function fechaRes() { res.hidden = true; res.innerHTML = ''; }
  function achar(v) {
    if (/^\d+$/.test(v)) { var n = parseInt(v, 10); return n >= 1 && n <= C.totalHinos ? [n] : []; }
    var q = norm(v); return Object.keys(H).filter(function (k) { return norm(H[k]).indexOf(q) >= 0; }).map(Number);
  }
  function sugerir() {
    erro(''); var v = inp.value.trim(); res.innerHTML = ''; if (!v) return fechaRes();
    var it = achar(v), tot = it.length; it = it.slice(0, 30);
    if (!tot) { var l = document.createElement('li'); l.className = 'indisp'; l.textContent = 'Nenhum hino encontrado. Digite o número (1 a ' + C.totalHinos + ').'; res.appendChild(l); }
    it.forEach(function (n) {
      var li = document.createElement('li'); li.tabIndex = 0; li.innerHTML = '<b>' + pad(n) + '</b>'; li.appendChild(document.createTextNode(titulo(n)));
      li.addEventListener('click', function () { adicionar(n); }); li.addEventListener('keydown', function (e) { if (e.key === 'Enter') adicionar(n); }); res.appendChild(li);
    });
    if (tot > it.length) { var m = document.createElement('li'); m.className = 'indisp'; m.textContent = '+ ' + (tot - it.length) + ' resultados. Digite mais letras.'; res.appendChild(m); }
    res.hidden = false;
  }
  inp.addEventListener('input', sugerir); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('btnAdd').click(); } });
  $('btnAdd').addEventListener('click', function () {
    var v = inp.value.trim(); if (!v) return erro('Digite o número ou o nome do hino.');
    if (/^\d+$/.test(v)) return adicionar(parseInt(v, 10));
    var a = achar(v); if (a.length === 1) return adicionar(a[0]); sugerir();
  });
  $('btnLimpar').addEventListener('click', function () { comp = []; av = []; render(); });

  /* WhatsApp */
  $('btnPedido').addEventListener('click', function () {
    var c = calc(), t = 'Olá! Quero fazer um pedido do *Hinário nº 5*:\n';
    if (comp.length) {
      t += '\n*Hinários completos* (' + C.totalHinos + ' hinos cada):\n' + comp.map(function (i) { return '• ' + por[i].nome + ' – R$ ' + brl(por[i].completo); }).join('\n');
      if (c.d) t += '\nDesconto pack (−' + Math.round(c.d * 100) + '%): − R$ ' + brl(c.desc);
      t += '\n';
    }
    var ap = PR.filter(function (p) { return av.some(function (x) { return x.p === p.id; }); });
    if (ap.length) t += '\n*Hinos avulsos*:\n' + ap.map(function (p) {
      var ns = av.filter(function (x) { return x.p === p.id; }).map(function (x) { return x.n; }).sort(function (a, b) { return a - b; });
      return '• ' + p.nome + ': ' + ns.map(function (n) { return pad(n) + ' ' + titulo(n); }).join('; ') + ' (' + ns.length + ' × R$ ' + brl(p.avulso) + ')';
    }).join('\n') + '\n';
    t += '\n*Total: R$ ' + brl(c.total) + '*\nPode me passar os dados para o pagamento via Pix?';
    window.open('https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
  if (C.youtube) { var f = $('ftCanal'); f.href = C.youtube; f.hidden = false; }
  $('btnCopiar').addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(C.pix.chave).then(function () { toast('Chave Pix copiada'); }, function () { toast('Copie manualmente a chave'); });
    else { var r = document.createRange(); r.selectNodeContents($('pixChave')); var g = getSelection(); g.removeAllRanges(); g.addRange(r); toast('Selecionada: toque em copiar'); }
  });

  /* reveal, botão flutuante, PWA */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  var fab = $('fab'), compra = $('comprar');
  function fabCheck() {
    var r = compra.getBoundingClientRect(), n = comp.length + av.length;
    fab.hidden = !(window.scrollY > 500 && (r.top > innerHeight * .9 || r.bottom < 0));
    fab.innerHTML = n ? 'Meu pedido <small>' + n + ' item(ns) · R$ ' + brl(calc().total) + '</small>' : 'Comprar';
  }
  addEventListener('scroll', fabCheck, { passive: true });
  var pi; addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pi = e; $('btnInstalar').hidden = false; });
  $('btnInstalar').addEventListener('click', function () { if (!pi) return; pi.prompt(); pi.userChoice.then(function () { pi = null; $('btnInstalar').hidden = true; }); });
  addEventListener('appinstalled', function () { $('btnInstalar').hidden = true; });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  render();
})();
