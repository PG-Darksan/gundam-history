// =============================================================================
// オリジナルSVG図解ジェネレーター
// ※ 公式サイト画像・キャラクター・機体デザインは一切使用せず、
//    純粋な歴史年表・分岐チャート・抽象幾何学モチーフのみで構成しています。
// =============================================================================

window.GUNDAM_DIAGRAMS = (() => {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * 宇宙世紀「正史・外伝・パラレル・遥か未来」のインタラクティブ分岐図SVG
   */
  function renderCanonTreeSvg() {
    const mainNodes = [
      { id: "first-gundam", x: 24, w: 96, title: "初代ガンダム", sub: "U.C. 0079" },
      { id: "z-gundam", x: 136, w: 88, title: "Ζガンダム", sub: "U.C. 0087" },
      { id: "zz-gundam", x: 240, w: 88, title: "ガンダムΖΖ", sub: "U.C. 0088" },
      { id: "chars-counterattack", x: 344, w: 106, title: "逆襲のシャア", sub: "U.C. 0093" },
      { id: "gundam-uc", x: 466, w: 94, title: "ガンダムUC", sub: "U.C. 0096" },
      { id: "gundam-nt", x: 576, w: 92, title: "ガンダムNT", sub: "U.C. 0097" },
      { id: "hathaway-1", x: 684, w: 118, title: "閃光のハサウェイ", sub: "U.C. 0105 (I・II)" },
      { id: "gundam-f91", x: 818, w: 84, title: "ガンダムF91", sub: "U.C. 0123" },
      { id: "v-gundam", x: 918, w: 86, title: "Vガンダム", sub: "U.C. 0153" },
      { id: "turn-a", x: 1020, w: 84, title: "∀ガンダム", sub: "C.C. 2345", tone: "future" }
    ];

    const sideNodes = [
      { id: "08ms-team", x: 32, w: 120, title: "第08MS小隊", sub: "U.C. 0079 地上戦", anchorX: 72 },
      { id: "0080-war-in-the-pocket", x: 168, w: 124, title: "0080 ポケ戦", sub: "U.C. 0079 末期", anchorX: 72 },
      { id: "requiem-for-vengeance", x: 308, w: 136, title: "復讐のレクイエム", sub: "U.C. 0079 欧州", anchorX: 72 },
      { id: "0083-stardust", x: 464, w: 120, title: "0083", sub: "U.C. 0083 幕間", anchorX: 180 },
      { id: "twilight-axis", x: 608, w: 132, title: "Twilight AXIS", sub: "U.C. 0096 後半", anchorX: 513 },
      { id: "silver-phantom", x: 758, w: 126, title: "銀灰の幻影", sub: "U.C. 0096 VR", anchorX: 513 },
      { id: "g-saviour", x: 924, w: 148, title: "G-SAVIOUR", sub: "U.C. 0223 参考枠", anchorX: 961 }
    ];

    const branchNodes = [
      { id: "the-origin", x: 24, w: 134, title: "THE ORIGIN", sub: "U.C. 0068–0079", anchorX: 72, tag: "再解釈" },
      { id: "cucuruz-doan", x: 174, w: 146, title: "ククルス・ドアンの島", sub: "ORIGIN系 0079", anchorX: 91, tag: "連繋" },
      { id: "thunderbolt", x: 338, w: 136, title: "サンダーボルト", sub: "U.C. 0079–0080", anchorX: 72, tag: "別解釈" },
      { id: "gquuuuuux", x: 494, w: 166, title: "GQuuuuuuX", sub: "U.C. 0085 ジオン勝利IF", anchorX: 72, tag: "IF分岐" },
      { id: "z-gundam-movies", x: 682, w: 164, title: "劇場版Ζ三部作", sub: "U.C. 0087 別結末", anchorX: 180, tag: "結末変更" },
      { id: "g-reco", x: 882, w: 204, title: "Gのレコンギスタ", sub: "R.C. 1014（∀前後で議論）", anchorX: 961, tone: "future", tag: "次世紀" }
    ];

    const sideY = 66;
    const mainY = 216;
    const branchY = 366;
    const h = 48;

    const sideConnectors = sideNodes
      .map((n) => {
        const cx = n.x + n.w / 2;
        const midY = (sideY + h + mainY) / 2;
        return `<path d="M ${cx} ${sideY + h} C ${cx} ${midY}, ${n.anchorX} ${midY}, ${n.anchorX} ${mainY}" class="diagram-edge diagram-edge--side"/>`;
      })
      .join("");

    const branchConnectors = branchNodes
      .map((n) => {
        const cx = n.x + n.w / 2;
        const edgeClass = n.tone === "future" ? "diagram-edge diagram-edge--future" : "diagram-edge diagram-edge--parallel";
        if (n.id === "cucuruz-doan") {
          return `<line x1="158" y1="${branchY + h / 2}" x2="${n.x}" y2="${branchY + h / 2}" class="diagram-edge diagram-edge--parallel"/>`;
        }
        const midY = (mainY + h + branchY) / 2;
        return `<path d="M ${n.anchorX} ${mainY + h} C ${n.anchorX} ${midY}, ${cx} ${midY}, ${cx} ${branchY}" class="${edgeClass}"/>`;
      })
      .join("");

    const mainSpine = `
      <line x1="120" y1="${mainY + h / 2}" x2="918" y2="${mainY + h / 2}" class="diagram-edge diagram-edge--main"/>
      <line x1="1004" y1="${mainY + h / 2}" x2="1020" y2="${mainY + h / 2}" class="diagram-edge diagram-edge--future"/>
    `;

    function renderNode(n, y, defaultTone) {
      const tone = n.tone || defaultTone;
      const cx = n.x + n.w / 2;
      return `
        <g class="diagram-node diagram-node--${tone}" data-work-id="${n.id}" role="button" tabindex="0" aria-label="${escapeHtml(n.title)} の詳細を開く">
          <rect x="${n.x}" y="${y}" width="${n.w}" height="${h}" rx="8"/>
          <text x="${cx}" y="${y + 20}" text-anchor="middle" class="diagram-node-title">${escapeHtml(n.title)}</text>
          <text x="${cx}" y="${y + 36}" text-anchor="middle" class="diagram-node-sub">${escapeHtml(n.sub)}</text>
        </g>
      `;
    }

    return `
      <svg class="canon-tree-svg" viewBox="0 0 1128 456" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宇宙世紀の正史・外伝・パラレル分岐構造図">
        <!-- レーン背景バンド -->
        <rect x="8" y="20" width="1112" height="112" rx="12" class="diagram-lane diagram-lane--side"/>
        <rect x="8" y="168" width="1112" height="114" rx="12" class="diagram-lane diagram-lane--main"/>
        <rect x="8" y="318" width="1112" height="116" rx="12" class="diagram-lane diagram-lane--parallel"/>

        <!-- 接続線（見出しピルとノードより背面に描画） -->
        ${sideConnectors}
        ${branchConnectors}
        ${mainSpine}

        <!-- レーン見出し（不透明ピル背景で接続線との重なりを完全防止） -->
        <g class="diagram-lane-tag">
          <rect x="20" y="30" width="388" height="24" rx="5" class="diagram-lane-pill"/>
          <text x="30" y="46" class="diagram-lane-label diagram-lane-label--side">SIDE STORY / 外伝・並走ライン（同時期の別戦線・幕間）</text>
        </g>
        <g class="diagram-lane-tag">
          <rect x="20" y="178" width="446" height="24" rx="5" class="diagram-lane-pill"/>
          <text x="30" y="194" class="diagram-lane-label diagram-lane-label--main">MAINLINE CANON / 宇宙世紀・本流正史（クリックで詳細解説）</text>
        </g>
        <g class="diagram-lane-tag">
          <rect x="20" y="328" width="398" height="24" rx="5" class="diagram-lane-pill"/>
          <text x="30" y="344" class="diagram-lane-label diagram-lane-label--parallel">PARALLEL &amp; FUTURE / パラレル・IF分岐・別解釈・次世紀</text>
        </g>

        <!-- ノード -->
        ${sideNodes.map((n) => renderNode(n, sideY, "sidestory")).join("")}
        ${mainNodes.map((n) => renderNode(n, mainY, "main")).join("")}
        ${branchNodes.map((n) => renderNode(n, branchY, "parallel")).join("")}
      </svg>
    `;
  }

  /**
   * 作品カード上部のオリジナル抽象幾何学テクニカルヘッダーSVG
   * （公式画像・機体デザインは使わず、年号と軌道モチーフのみでデザイン）
   */
  function renderCardHeaderSvg(work) {
    const p = work.motif?.primary || "#224B8A";
    const s = work.motif?.secondary || "#B8332A";
    const pattern = work.motif?.pattern || "orbital-split";

    let geometry = "";
    switch (pattern) {
      case "tricolor-grid":
        geometry = `
          <rect x="0" y="0" width="360" height="58" fill="${p}" fill-opacity="0.10"/>
          <circle cx="304" cy="29" r="44" fill="none" stroke="${p}" stroke-width="1.4" stroke-opacity="0.34"/>
          <circle cx="304" cy="29" r="24" fill="none" stroke="${s}" stroke-width="1.4" stroke-opacity="0.45"/>
          <line x1="230" y1="29" x2="352" y2="29" stroke="${p}" stroke-width="1" stroke-opacity="0.25"/>
          <rect x="298" y="23" width="12" height="12" transform="rotate(45 304 29)" fill="${s}" fill-opacity="0.82"/>
        `;
        break;
      case "prism-branch":
      case "chevron-split":
        geometry = `
          <path d="M 190 58 L 250 18 L 360 18" fill="none" stroke="${p}" stroke-width="2" stroke-opacity="0.45"/>
          <path d="M 190 58 L 268 42 L 360 42" fill="none" stroke="${s}" stroke-width="1.8" stroke-dasharray="5 4" stroke-opacity="0.58"/>
          <circle cx="250" cy="18" r="4" fill="${p}"/>
          <circle cx="268" cy="42" r="4" fill="${s}"/>
          <polygon points="318,10 344,29 318,48 292,29" fill="${p}" fill-opacity="0.12" stroke="${p}" stroke-opacity="0.36"/>
        `;
        break;
      case "axis-orbit":
      case "orbital-elevator":
      case "elevator-ring":
        geometry = `
          <ellipse cx="298" cy="30" rx="56" ry="18" transform="rotate(-14 298 30)" fill="none" stroke="${p}" stroke-width="1.5" stroke-opacity="0.38"/>
          <ellipse cx="298" cy="30" rx="34" ry="11" transform="rotate(18 298 30)" fill="none" stroke="${s}" stroke-width="1.3" stroke-opacity="0.42"/>
          <circle cx="298" cy="30" r="6" fill="${s}" fill-opacity="0.78"/>
          <circle cx="344" cy="18" r="3" fill="${p}"/>
        `;
        break;
      case "butterfly-arc":
      case "phoenix-arc":
      case "freedom-crest":
        geometry = `
          <path d="M 244 48 Q 294 6 346 48" fill="none" stroke="${p}" stroke-width="1.8" stroke-opacity="0.42"/>
          <path d="M 258 50 Q 294 18 332 50" fill="none" stroke="${s}" stroke-width="1.6" stroke-opacity="0.52"/>
          <circle cx="295" cy="24" r="4.5" fill="${s}"/>
          <line x1="226" y1="48" x2="352" y2="48" stroke="${p}" stroke-width="1" stroke-opacity="0.22"/>
        `;
        break;
      case "lightning-vector":
      case "horizon-flash":
      case "radar-cross":
        geometry = `
          <polyline points="232,44 268,20 290,34 336,12" fill="none" stroke="${s}" stroke-width="2" stroke-opacity="0.65"/>
          <circle cx="336" cy="12" r="3.5" fill="${s}"/>
          <circle cx="268" cy="20" r="3" fill="${p}"/>
          <line x1="210" y1="46" x2="350" y2="46" stroke="${p}" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.3"/>
        `;
        break;
      default:
        geometry = `
          <circle cx="312" cy="30" r="36" fill="${p}" fill-opacity="0.08" stroke="${p}" stroke-width="1.3" stroke-opacity="0.32"/>
          <path d="M 242 42 Q 282 14 348 26" fill="none" stroke="${s}" stroke-width="1.6" stroke-opacity="0.48"/>
          <circle cx="282" cy="24" r="3.5" fill="${p}"/>
          <circle cx="326" cy="25" r="3" fill="${s}"/>
        `;
    }

    return `
      <svg class="work-motif-svg" viewBox="0 0 360 58" preserveAspectRatio="xMaxYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="360" height="58" fill="${p}" fill-opacity="0.05"/>
        <rect x="0" y="0" width="4" height="58" fill="${p}"/>
        ${geometry}
      </svg>
    `;
  }

  return {
    renderCanonTreeSvg,
    renderCardHeaderSvg
  };
})();
