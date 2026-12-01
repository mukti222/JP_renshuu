/* Mesin latihan/pembahasan JLPT N3 2025.
   Dipakai oleh jlpt/moji-goi-2025.html & jlpt/bunpou-dokkai-2025.html.
   Data deck ada di window.JLPT_DECK (lihat *-data.js). */
(function () {
    'use strict';

    var D = window.JLPT_DECK;
    var app = document.getElementById('app');
    if (!D || !app) return;

    var state = { mode: 'choose', answers: {}, submitted: false };
    var flat = [];
    D.sections.forEach(function (section) {
        section.items.forEach(function (item) {
            item.__section = section;
            flat.push(item);
        });
    });
    var total = flat.length;

    function fmt(n) {
        if (Number.isInteger(n)) return String(n);
        return String(Number(n.toFixed(2))).replace('.', ',');
    }

    function countAnswered() {
        return flat.filter(function (it) { return state.answers[it.n]; }).length;
    }

    function computeScore() {
        var rows = D.sections.map(function (section) {
            var correct = 0;
            section.items.forEach(function (it) {
                if (state.answers[it.n] === it.answer) correct += 1;
            });
            return {
                title: section.title,
                correct: correct,
                count: section.items.length,
                points: section.points,
                earned: correct * section.points,
                max: section.items.length * section.points
            };
        });
        var earned = 0, max = 0;
        rows.forEach(function (r) { earned += r.earned; max += r.max; });
        return { rows: rows, earned: earned, max: max };
    }

    function passageHTML(key) {
        var p = D.passages && D.passages[key];
        if (!p) return '';
        var body = p.html
            ? p.html
            : (p.paragraphs || []).map(function (t) { return '<p>' + t + '</p>'; }).join('');
        return '<div class="passage-box">' +
            (p.title ? '<div class="ptitle">' + p.title + '</div>' : '') +
            body +
            (p.note ? '<div class="pnote">' + p.note + '</div>' : '') +
            '</div>';
    }

    function choiceHTML(item, index, text, mode) {
        var num = index + 1;
        var chosen = state.answers[item.n] === num;
        var revealed = mode === 'pembahasan' || state.submitted;
        var cls = 'choice';
        if (revealed) {
            if (num === item.answer) cls += ' correct';
            else if (chosen) cls += ' wrong';
        } else if (chosen) {
            cls += ' selected';
        }
        var mark = revealed && num === item.answer ? '✓' : (revealed && chosen ? '✕' : num);
        var badge = '';
        if (revealed && num === item.answer) badge = '<span class="tag-ok">Benar</span>';
        else if (revealed && chosen) badge = '<span class="tag-no">Pilihanmu</span>';

        var showNote = !!item.notes && !!item.notes[index] && (
            mode === 'pembahasan' ||
            (state.submitted && (num === item.answer || num === state.answers[item.n]))
        );

        return '<button type="button" class="' + cls + '" data-i="' + num + '">' +
            '<span class="choice-row">' +
            '<span class="choice-mark">' + mark + '</span>' +
            '<span class="choice-text">' + text + '</span>' +
            badge +
            '</span>' +
            (showNote ? '<span class="choice-ex">' + item.notes[index] + '</span>' : '') +
            '</button>';
    }

    function itemHTML(item, mode) {
        var revealed = mode === 'pembahasan' || state.submitted;
        var html = '<div class="qcard" data-n="' + item.n + '">' +
            '<div class="qmeta">' +
            '<span class="qnum">' + item.n + '</span>' +
            '<span class="qtag">' + item.tag + '</span>' +
            (revealed ? '<span class="answer-badge">Jawaban: ' + item.answer + '</span>' : '') +
            '</div>' +
            '<div class="qtext">' + item.text + '</div>' +
            '<div class="choices">';
        item.choices.forEach(function (c, i) {
            html += choiceHTML(item, i, c, mode);
        });
        html += '</div>';
        if (revealed && item.full) {
            html += '<div class="full-sentence"><div class="ftitle">Kalimat lengkap</div>' + item.full + '</div>';
        }
        return html + '</div>';
    }

    function sectionsHTML(mode) {
        var html = '';
        D.sections.forEach(function (section) {
            html += '<h2 class="section-title">' + section.title +
                '<span class="pts">' + fmt(section.points) + ' poin/soal &middot; ' +
                fmt(section.items.length * section.points) + ' poin</span></h2>';
            if (section.desc) html += '<p class="section-desc">' + section.desc + '</p>';
            var lastPassage = null;
            section.items.forEach(function (item) {
                if (item.passageKey) {
                    if (item.passageKey !== lastPassage) html += passageHTML(item.passageKey);
                    lastPassage = item.passageKey;
                } else {
                    lastPassage = null;
                }
                html += itemHTML(item, mode);
            });
        });
        return html;
    }

    function renderChoose() {
        var intro = D.intro || [];
        var formula = (D.formula || []).map(function (f) {
            return '<li><span>' + f.label + '</span><b>' + f.points + '</b></li>';
        }).join('');
        var max = 0;
        D.sections.forEach(function (s) { max += s.items.length * s.points; });

        app.innerHTML =
            '<section class="card">' +
            '<h2>Pilih mode</h2>' +
            intro.map(function (t) { return '<p class="muted">' + t + '</p>'; }).join('') +
            '<div class="mode-grid">' +
            '<button type="button" class="mode-btn" data-mode="latihan">' +
            '<span class="mode-ico">✎</span><b>Latihan</b>' +
            '<small>Pilih jawaban untuk semua soal, lalu submit &mdash; skor dihitung otomatis sesuai rumus poin.</small>' +
            '</button>' +
            '<button type="button" class="mode-btn" data-mode="pembahasan">' +
            '<span class="mode-ico">💡</span><b>Pembahasan</b>' +
            '<small>Jawaban benar ditandai, setiap pilihan diberi alasan kenapa benar atau salah.</small>' +
            '</button>' +
            '</div></section>' +
            '<section class="card"><h3>Rumus poin</h3><ul class="formula">' + formula + '</ul>' +
            '<p class="muted" style="margin-top:10px">Total maksimum ' + fmt(max) + ' poin &middot; ' + total + ' soal.</p></section>';
    }

    function toolbar(mode) {
        return '<div class="toolbar">' +
            '<button type="button" class="btn" data-act="choose">&larr; Ganti mode</button>' +
            (mode === 'latihan'
                ? '<button type="button" class="btn" data-act="pembahasan">Lihat pembahasan</button>'
                : '<button type="button" class="btn" data-act="latihan">Coba latihan</button>') +
            '</div>';
    }

    function resultHTML() {
        var score = computeScore();
        var unanswered = total - countAnswered();
        var pct = score.max ? Math.round((score.earned / score.max) * 100) : 0;
        var rows = score.rows.map(function (r) {
            return '<li><span>' + r.title + ' &middot; ' + r.correct + '/' + r.count + ' benar</span>' +
                '<b>' + fmt(r.earned) + ' / ' + fmt(r.max) + '</b></li>';
        }).join('');
        return '<section class="card result">' +
            '<h2>Hasil latihan</h2>' +
            '<div class="bigscore">' + fmt(score.earned) + ' <span>/ ' + fmt(score.max) + ' poin</span></div>' +
            '<div class="pct">' + pct + '% dari total poin &middot; ' + countAnswered() + '/' + total + ' soal dijawab' +
            (unanswered ? ' (' + unanswered + ' kosong dihitung salah)' : '') + '</div>' +
            '<ul class="formula">' + rows + '</ul>' +
            '<div class="actions">' +
            '<button type="button" class="btn" data-act="pembahasan">Buka pembahasan</button>' +
            '<button type="button" class="btn" data-act="retry">Ulangi latihan</button>' +
            '</div></section>';
    }

    function renderLatihan() {
        var html = toolbar('latihan') + (state.submitted ? resultHTML() : '') + sectionsHTML('latihan');
        if (!state.submitted) {
            html += '<div class="submitbar">' +
                '<span class="progress" id="progress">Terjawab <b>' + countAnswered() + '</b> / ' + total + '</span>' +
                '<button type="button" class="btn btn-primary" id="btnSubmit">Submit jawaban</button>' +
                '</div>';
        }
        app.innerHTML = html;
    }

    function renderPembahasan() {
        app.innerHTML = toolbar('pembahasan') + sectionsHTML('pembahasan');
    }

    function render() {
        if (state.mode === 'latihan') renderLatihan();
        else if (state.mode === 'pembahasan') renderPembahasan();
        else renderChoose();
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function updateProgress() {
        var el = document.getElementById('progress');
        if (el) el.innerHTML = 'Terjawab <b>' + countAnswered() + '</b> / ' + total;
    }

    app.addEventListener('click', function (e) {
        var modeBtn = e.target.closest('.mode-btn');
        if (modeBtn) {
            state.mode = modeBtn.getAttribute('data-mode');
            state.answers = {};
            state.submitted = false;
            render();
            return;
        }

        var actBtn = e.target.closest('[data-act]');
        if (actBtn) {
            var act = actBtn.getAttribute('data-act');
            if (act === 'choose') {
                state.mode = 'choose';
                state.answers = {};
                state.submitted = false;
                render();
            } else if (act === 'retry') {
                state.mode = 'latihan';
                state.answers = {};
                state.submitted = false;
                render();
            } else if (act === 'pembahasan') {
                state.mode = 'pembahasan';
                render();
            } else if (act === 'latihan') {
                state.mode = 'latihan';
                state.answers = {};
                state.submitted = false;
                render();
            }
            return;
        }

        if (e.target.closest('#btnSubmit')) {
            if (!state.submitted) {
                state.submitted = true;
                render();
            }
            return;
        }

        if (state.mode !== 'latihan' || state.submitted) return;

        var choice = e.target.closest('.choice');
        if (!choice) return;
        var card = choice.closest('.qcard');
        if (!card) return;
        var n = Number(card.getAttribute('data-n'));
        var value = Number(choice.getAttribute('data-i'));
        if (!n || !value) return;
        state.answers[n] = value;
        card.querySelectorAll('.choice').forEach(function (el) {
            el.classList.toggle('selected', Number(el.getAttribute('data-i')) === value);
        });
        updateProgress();
    });

    render();
})();
