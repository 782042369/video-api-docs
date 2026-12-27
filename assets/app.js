(function () {
  var data = window.DOCS_CATALOG;
  if (!data) return;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
      btn.textContent = "已复制";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        btn.textContent = btn.dataset.origLabel;
      }, 1400);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }

    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function renderModelFilters() {
    var bar = document.getElementById("model-filters");
    var grid = document.getElementById("model-grid");
    if (!bar || !grid) return;

    var active = "all";

    function drawCards() {
      var list = data.videoCards.filter(function (c) {
        return active === "all" || c.tags.indexOf(active) !== -1;
      });
      grid.innerHTML = list
        .map(function (c) {
          var chips = c.models
            .map(function (m) {
              return (
                '<button type="button" class="model-copy-chip" data-copy="' +
                esc(m) +
                '" title="点击复制模型名">' +
                esc(m) +
                "</button>"
              );
            })
            .join("");
          var meta = c.meta
            .map(function (t) {
              return '<span class="meta-tag">' + esc(t) + "</span>";
            })
            .join("");
          return (
            '<article class="model-card" id="' +
            esc(c.id) +
            '">' +
            '<div class="model-card-head"><div class="model-names">' +
            chips +
            '</div><span class="tag ' +
            esc(c.badgeKind) +
            '">' +
            esc(c.badge) +
            "</span></div>" +
            '<p class="model-price">' +
            esc(c.price) +
            "</p>" +
            '<p class="model-desc">' +
            esc(c.summary) +
            "</p>" +
            '<div class="model-card-foot"><div class="meta-tags">' +
            meta +
            '</div><a class="card-link" href="' +
            esc(c.target) +
            '">查看明细 →</a></div>' +
            "</article>"
          );
        })
        .join("");
    }

    bar.innerHTML = data.filters
      .map(function (f) {
        return (
          '<button type="button" class="filter-chip' +
          (f.id === active ? " active" : "") +
          '" data-filter="' +
          esc(f.id) +
          '">' +
          esc(f.label) +
          "</button>"
        );
      })
      .join("");

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      active = btn.dataset.filter;
      bar.querySelectorAll(".filter-chip").forEach(function (b) {
        b.classList.toggle("active", b.dataset.filter === active);
      });
      drawCards();
    });

    drawCards();
  }

  function renderCatalogTables() {
    var h3Body = document.getElementById("h3-tbody");
    if (h3Body) {
      h3Body.innerHTML = data.h3Rows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            "</code></td><td>" +
            esc(r.billing) +
            '</td><td class="td-num">' +
            esc(r.duration) +
            "</td><td>" +
            esc(r.resolution) +
            '</td><td class="td-num">' +
            esc(r.price) +
            "</td><td>" +
            esc(r.note) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var sdjBody = document.getElementById("sdj-tbody");
    if (sdjBody) {
      sdjBody.innerHTML = data.sdjRows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            "</code></td><td>" +
            esc(r.resolutions) +
            '</td><td class="num">' +
            esc(r.normalPrice) +
            '</td><td class="num">' +
            esc(r.refPrice) +
            "</td><td>" +
            esc(r.note) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var ppBody = document.getElementById("sd-perpiece-tbody");
    if (ppBody) {
      ppBody.innerHTML = data.sdPerPieceRows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            '</code></td><td class="td-num">' +
            esc(r.price) +
            "</td><td>" +
            esc(r.spec) +
            "</td><td>" +
            esc(r.note) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var klingBody = document.getElementById("kling-tbody");
    if (klingBody) {
      klingBody.innerHTML = data.klingRows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            "</code></td><td>" +
            esc(r.resolutions) +
            '</td><td class="num">' +
            esc(r.price) +
            "</td><td>" +
            esc(r.note) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var wanBody = document.getElementById("wan3-tbody");
    if (wanBody) {
      wanBody.innerHTML = data.wan3Rows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            '</code></td><td class="td-num">' +
            esc(r.p480) +
            '</td><td class="td-num">' +
            esc(r.p720) +
            '</td><td class="td-num">' +
            esc(r.p1080) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var hwBody = document.getElementById("happywan-tbody");
    if (hwBody) {
      hwBody.innerHTML = data.happywanRows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            '</code></td><td class="td-num">' +
            esc(r.p480) +
            '</td><td class="td-num">' +
            esc(r.p720) +
            '</td><td class="td-num">' +
            esc(r.p1080) +
            "</td><td>" +
            esc(r.note) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var imgBody = document.getElementById("gpt-image-tbody");
    if (imgBody) {
      imgBody.innerHTML = data.gptImageRows
        .map(function (r) {
          return (
            '<tr id="' +
            esc(r.id) +
            '"><td><code>' +
            esc(r.model) +
            "</code></td><td>" +
            esc(r.tier) +
            '</td><td class="td-num">' +
            esc(r.price) +
            "</td><td>" +
            esc(r.note) +
            "</td></tr>"
          );
        })
        .join("");
    }

    var billBody = document.getElementById("billing-tbody");
    if (billBody) {
      billBody.innerHTML = data.billingGroups
        .map(function (g) {
          var head = '<tr class="group-row"><td colspan="3">' + esc(g.category) + "</td></tr>";
          var rows = g.rows
            .map(function (r) {
              return (
                "<tr><td><code>" +
                esc(r.model) +
                "</code></td><td>" +
                esc(r.rule) +
                '</td><td class="num">' +
                esc(r.price) +
                "</td></tr>"
              );
            })
            .join("");
          return head + rows;
        })
        .join("");
    }
  }

  function initEstimator() {
    var catBar = document.getElementById("calc-cat");
    var fields = document.getElementById("calc-fields");
    var outVal = document.getElementById("calc-value");
    var outFormula = document.getElementById("calc-formula");
    if (!catBar || !fields || !outVal || !outFormula) return;

    var cat = "video";

    function fmtYen(n) {
      return "¥" + (Math.round(n * 1000) / 1000).toFixed(n < 1 && Math.round(n * 1000) % 10 !== 0 ? 3 : 2);
    }

    function compute() {
      if (cat === "video") {
        var modelSel = document.getElementById("est-v-model");
        var item = data.estimator.video.find(function (m) { return m.id === modelSel.value; });
        if (!item) return;
        if (item.mode === "piece") {
          outVal.textContent = fmtYen(item.price);
          outFormula.textContent = item.id + " 按条一口价，单次成功出片固定 " + fmtYen(item.price) + "，与时长无关。";
          return;
        }
        var tierSel = document.getElementById("est-v-tier");
        var secEl = document.getElementById("est-v-sec");
        var refSecEl = document.getElementById("est-v-refsec");
        var refCheck = document.getElementById("est-v-hasref");
        var secs = Math.max(item.min, Math.min(item.max, Number(secEl.value) || item.def));
        var tier = tierSel.value;
        var unit = item.refSurcharge && refCheck && refCheck.checked ? item.refTiers[tier] : item.tiers[tier];
        var refSecs = item.refBills && refSecEl ? Math.max(0, Number(refSecEl.value) || 0) : 0;
        var billSecs = secs + refSecs;
        var total = billSecs * unit;
        outVal.textContent = fmtYen(total);
        if (item.refBills && refSecs > 0) {
          outFormula.textContent = "(" + secs + " 秒成片 + " + refSecs + " 秒参考视频) × ¥" + unit + "/秒（" + tier + "）= " + fmtYen(total);
        } else if (item.refSurcharge && refCheck && refCheck.checked) {
          outFormula.textContent = secs + " 秒成片 × ¥" + unit + "/秒（" + tier + " 参考视频价，参考片不计秒）= " + fmtYen(total);
        } else {
          outFormula.textContent = secs + " 秒成片 × ¥" + unit + "/秒（" + tier + "）= " + fmtYen(total);
        }
      } else if (cat === "image") {
        var imgSel = document.getElementById("est-i-model");
        var imgItem = data.estimator.image.find(function (m) { return m.id === imgSel.value; });
        var count = Math.max(1, Math.min(30, Number(document.getElementById("est-i-count").value) || 1));
        var refInEl = document.getElementById("est-i-ref");
        var refIn = imgItem.mode === "seedream" && refInEl ? Math.max(0, Math.min(10, Number(refInEl.value) || 0)) : 0;
        var cost = count * imgItem.unit + refIn * (imgItem.inputUnit || 0);
        outVal.textContent = fmtYen(cost);
        if (imgItem.mode === "seedream" && refIn > 0) {
          outFormula.textContent = count + " 张输出 × ¥" + imgItem.unit + " + " + refIn + " 张参考输入图 × ¥" + imgItem.inputUnit + " = " + fmtYen(cost);
        } else {
          outFormula.textContent = count + " 张输出 × ¥" + imgItem.unit + "/张 = " + fmtYen(cost);
        }
      } else {
        var chars = Math.max(1, Math.min(10000, Number(document.getElementById("est-t-chars").value) || 1000));
        var units = Math.ceil(chars / 1000);
        var ttsTotal = units * data.estimator.tts[0].unitPerK;
        outVal.textContent = fmtYen(ttsTotal);
        outFormula.textContent = chars + " 字 → 向上取整 " + units + " 千字 × ¥0.975/千字 = " + fmtYen(ttsTotal);
      }
    }

    function renderVideoSubfields(modelId) {
      var item = data.estimator.video.find(function (m) { return m.id === modelId; }) || data.estimator.video[0];
      var sub = document.getElementById("est-v-sub");
      if (!sub) return;
      if (item.mode === "piece") {
        sub.innerHTML = '<div class="field full"><label>计费说明</label><p style="margin:4px 0;font-size:13.5px;color:var(--muted)">该型号一口价结算，无需选择分辨率或时长倍率。</p></div>';
        compute();
        return;
      }
      var tierOpts = Object.keys(item.tiers)
        .map(function (t) {
          return '<option value="' + esc(t) + '"' + (t === item.defTier ? " selected" : "") + ">" + esc(t) + "（¥" + item.tiers[t] + "/秒）</option>";
        })
        .join("");
      var html =
        '<div class="field"><label for="est-v-tier">清晰度档位</label><select id="est-v-tier">' +
        tierOpts +
        "</select></div>" +
        '<div class="field"><label for="est-v-sec">成片时长（' +
        item.min +
        "–" +
        item.max +
        ' 秒）</label><input id="est-v-sec" type="number" min="' +
        item.min +
        '" max="' +
        item.max +
        '" value="' +
        item.def +
        '"></div>';
      if (item.refBills) {
        html += '<div class="field full"><label for="est-v-refsec">参考视频总时长（秒，无参考视频填 0）</label><input id="est-v-refsec" type="number" min="0" max="60" value="0"></div>';
      } else if (item.refSurcharge) {
        html += '<div class="field full"><label class="field-check"><input id="est-v-hasref" type="checkbox"> 携带参考视频（仅按成片秒数乘参考视频单价）</label></div>';
      }
      sub.innerHTML = html;
      sub.querySelectorAll("select, input").forEach(function (el) {
        el.addEventListener("input", compute);
        el.addEventListener("change", compute);
      });
      compute();
    }

    function renderFields() {
      if (cat === "video") {
        var vOpts = data.estimator.video
          .map(function (m) {
            return '<option value="' + esc(m.id) + '">' + esc(m.label) + "</option>";
          })
          .join("");
        fields.innerHTML =
          '<div class="field full"><label for="est-v-model">选择视频模型</label><select id="est-v-model">' +
          vOpts +
          '</select></div><div id="est-v-sub" class="calc-fields" style="grid-column:1/-1;margin-top:0"></div>';
        var sel = document.getElementById("est-v-model");
        sel.addEventListener("change", function () { renderVideoSubfields(sel.value); });
        renderVideoSubfields(sel.value);
      } else if (cat === "image") {
        var iOpts = data.estimator.image
          .map(function (m) {
            return '<option value="' + esc(m.id) + '">' + esc(m.label) + "</option>";
          })
          .join("");
        fields.innerHTML =
          '<div class="field full"><label for="est-i-model">选择生图档位</label><select id="est-i-model">' +
          iOpts +
          "</select></div>" +
          '<div class="field"><label for="est-i-count">输出张数（含图层拆分总张数）</label><input id="est-i-count" type="number" min="1" max="30" value="1"></div>' +
          '<div class="field" id="est-i-refwrap" style="display:none"><label for="est-i-ref">参考输入图张数（0–10）</label><input id="est-i-ref" type="number" min="0" max="10" value="0"></div>';
        var isel = document.getElementById("est-i-model");
        var refWrap = document.getElementById("est-i-refwrap");
        function syncRef() {
          var cur = data.estimator.image.find(function (m) { return m.id === isel.value; });
          refWrap.style.display = cur && cur.mode === "seedream" ? "flex" : "none";
          compute();
        }
        isel.addEventListener("change", syncRef);
        fields.querySelectorAll("input").forEach(function (el) { el.addEventListener("input", compute); });
        syncRef();
      } else {
        fields.innerHTML =
          '<div class="field full"><label for="est-t-chars">合成文本字符数（1–10,000 字，含标点换行）</label><input id="est-t-chars" type="number" min="1" max="10000" value="1500"></div>';
        document.getElementById("est-t-chars").addEventListener("input", compute);
        compute();
      }
    }

    catBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn) return;
      cat = btn.dataset.cat;
      catBar.querySelectorAll(".tab-btn").forEach(function (b) {
        b.classList.toggle("active", b.dataset.cat === cat);
      });
      renderFields();
    });

    renderFields();
  }

  function initVoiceExplorer() {
    var tbody = document.getElementById("voice-tbody");
    var search = document.getElementById("voice-search");
    var gender = document.getElementById("voice-gender");
    var style = document.getElementById("voice-style");
    var countEl = document.getElementById("voice-count");
    var scrollWrap = document.getElementById("voice-scroll");
    var toggleBtn = document.getElementById("voice-expand");
    if (!tbody) return;

    function render() {
      var q = (search.value || "").trim().toLowerCase();
      var g = gender.value;
      var s = style.value;
      var rows = data.voices.filter(function (v) {
        if (g !== "all" && v.gender !== g) return false;
        if (s !== "all" && v.style !== s) return false;
        if (q && v.name.toLowerCase().indexOf(q) === -1 && v.id.indexOf(q) === -1 && v.style.toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      countEl.textContent = "显示 " + rows.length + " / " + data.voices.length + " 个音色";
      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--muted)">没有匹配的音色，换个关键词或重置筛选试试。</td></tr>';
        return;
      }
      tbody.innerHTML = rows
        .map(function (v) {
          return (
            "<tr><td>" +
            esc(v.name) +
            '</td><td class="td-num"><code>' +
            esc(v.id) +
            "</code></td><td>" +
            esc(v.gender) +
            "</td><td>" +
            (v.age === "—" && v.lang === "—" ? "—" : esc(v.age) + " / " + esc(v.lang)) +
            "</td><td>" +
            esc(v.style) +
            '</td><td class="td-num"><button type="button" class="copy-inline" data-copy="' +
            esc(v.id) +
            '">复制 ID</button></td></tr>'
          );
        })
        .join("");
    }

    search.addEventListener("input", render);
    gender.addEventListener("change", render);
    style.addEventListener("change", render);
    if (toggleBtn && scrollWrap) {
      toggleBtn.addEventListener("click", function () {
        var expanded = scrollWrap.classList.toggle("expanded");
        toggleBtn.textContent = expanded ? "收起音色列表" : "展开全部 50 个音色";
      });
    }
    render();
  }

  function initTabs() {
    document.querySelectorAll(".tab-group").forEach(function (group) {
      group.addEventListener("click", function (e) {
        var btn = e.target.closest(".tab-btn[data-tab]");
        if (!btn) return;
        var target = btn.dataset.tab;
        group.querySelectorAll(".tab-btn[data-tab]").forEach(function (b) {
          var on = b.dataset.tab === target;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        group.querySelectorAll(".tab-panel").forEach(function (p) {
          p.classList.toggle("active", p.id === target);
        });
      });
    });
  }

  function initCopyDelegation() {
    document.addEventListener("click", function (e) {
      var direct = e.target.closest("[data-copy]");
      if (direct) {
        copyText(direct.dataset.copy, direct);
        return;
      }
      var codeBtn = e.target.closest(".copy-code");
      if (codeBtn) {
        var pre = codeBtn.parentElement.querySelector("code");
        if (pre) copyText(pre.textContent, codeBtn);
      }
    });
  }

  function initTheme() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function apply(dark) {
      document.documentElement.classList.toggle("dark", dark);
      btn.textContent = dark ? "浅色" : "深色";
      btn.setAttribute("aria-label", dark ? "切换到浅色主题" : "切换到深色主题");
    }

    var saved = localStorage.getItem("video-doc-theme");
    var initial = saved ? saved === "dark" : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    apply(initial);

    btn.addEventListener("click", function () {
      var next = !document.documentElement.classList.contains("dark");
      localStorage.setItem("video-doc-theme", next ? "dark" : "light");
      apply(next);
    });
  }

  function initDrawerAndToc() {
    var openBtn = document.getElementById("menu-open");
    var closeBtn = document.getElementById("menu-close");
    var drawer = document.getElementById("mobile-drawer");
    var backdrop = document.getElementById("drawer-backdrop");
    var rail = document.getElementById("toc-rail");
    var drawerBody = document.getElementById("drawer-nav");

    if (rail && drawerBody) {
      drawerBody.innerHTML = rail.innerHTML;
    }

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      document.body.classList.toggle("drawer-open", open);
      if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setDrawer(false); });
    if (drawer) {
      drawer.addEventListener("click", function (e) {
        if (e.target.closest("a[href^='#']")) setDrawer(false);
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDrawer(false);
    });

    var links = Array.from(document.querySelectorAll("#toc-rail a[href^='#']"));
    var sections = links
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      var setActive = function (id) {
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      };
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
      );
      sections.forEach(function (s) { io.observe(s); });
      setActive(sections[0].id);
    }
  }

  renderModelFilters();
  renderCatalogTables();
  initEstimator();
  initVoiceExplorer();
  initTabs();
  initCopyDelegation();
  initTheme();
  initDrawerAndToc();

  // Re-align hash target after dynamic tables mount
  if (location.hash) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
})();
