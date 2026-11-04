let rows = [];
let rowIdCounter = 0;
let activeInputId = null;
let currentPageIndex = 0; // 0-indexed: 0 = Row 1, 1 = Row 2, etc.
let isScrollingCarousel = false;

// Calculator State
let calcValue = '0';
let calcOperation = null;
let calcPreviousValue = null;

const UNIT_CONVERSIONS = {
    'mm': 1,
    'cm': 10,
    'm': 1000,
    'in': 25.4,
    'ft': 304.8,
    'yd': 914.4
};

// Haptic Feedback helper
function triggerHaptic(pattern = [30, 20, 30]) {
    if (window.navigator && typeof window.navigator.vibrate === 'function') {
        try {
            window.navigator.vibrate(pattern);
        } catch (e) {
            // Ignore if vibration is restricted or unsupported
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    setupCalculator();
    addRow(false); // Add initial row without vibration/jump
});

function addRow(shouldScroll = true) {
    const id = rowIdCounter++;
    rows.push({
        id,
        val1: '',
        val1_ft: '',
        val1_in: '',
        unit1: 'm',
        val2: '',
        val2_ft: '',
        val2_in: '',
        unit2: 'm'
    });

    const newIndex = rows.length - 1;
    if (shouldScroll) {
        currentPageIndex = newIndex;
        triggerHaptic([45, 30, 45]);
    }

    renderRows();

    if (shouldScroll) {
        requestAnimationFrame(() => {
            goToPage(newIndex);
        });
    }
}

function removeRow(id) {
    triggerHaptic(25);
    rows = rows.filter(r => r.id !== id);

    // If all rows were removed, re-add one
    if (rows.length === 0) {
        addRow(false);
        return;
    }

    if (currentPageIndex >= rows.length) {
        currentPageIndex = rows.length - 1;
    }

    renderRows();
    requestAnimationFrame(() => {
        goToPage(currentPageIndex);
    });
}

function goToPage(index) {
    if (index >= 0 && index < rows.length) {
        currentPageIndex = index;
        updatePaginationHeader();
        const carousel = document.getElementById('rows-carousel');
        if (carousel) {
            const targetSlide = document.getElementById(`row-slide-${rows[index].id}`);
            if (targetSlide) {
                isScrollingCarousel = true;
                targetSlide.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
                setTimeout(() => { isScrollingCarousel = false; }, 400);
            }
        }
    }
}

function updatePaginationHeader() {
    const prevBtn = document.getElementById('btn-prev-page');
    const nextBtn = document.getElementById('btn-next-page');
    const pageMainText = document.getElementById('page-main-text');
    const pageSubText = document.getElementById('page-sub-text');

    if (prevBtn) prevBtn.disabled = (currentPageIndex === 0);
    if (nextBtn) nextBtn.disabled = (currentPageIndex === rows.length - 1);
    if (pageMainText) pageMainText.innerText = `Row ${currentPageIndex + 1} of ${rows.length}`;
    if (pageSubText) pageSubText.innerText = `Page ${currentPageIndex + 1}`;
}

function updateRow(id, field, value) {
    const row = rows.find(r => r.id === id);
    if (row) {
        row[field] = value;
        renderRows(true); // Preserve scroll position when editing
    }
}

// Format Feet and Inches without fractions (rounded up to nearest whole inch)
function formatFeetAndInches(totalInches) {
    let roundedInches = Math.ceil(totalInches);
    let ft = Math.floor(roundedInches / 12);
    let inches = roundedInches - (ft * 12);
    
    if (ft === 0) return `${inches} in`;
    if (inches === 0) return `${ft} ft`;
    return `${ft} ft ${inches} in`;
}

// Format Yard, Feet, Inches without fractions (rounded up to nearest whole inch)
function formatYardFeetInches(totalInches) {
    let roundedInches = Math.ceil(totalInches);
    let yd = Math.floor(roundedInches / 36);
    let remainingInches = roundedInches - (yd * 36);
    let ft = Math.floor(remainingInches / 12);
    let inches = remainingInches - (ft * 12);

    let parts = [];
    if (yd > 0) parts.push(`${yd} yd`);
    if (ft > 0) parts.push(`${ft} ft`);
    if (inches > 0 || parts.length === 0) parts.push(`${inches} in`);
    
    return parts.join(', ');
}

function getEffectiveValueInMm(row, valPrefix, unit) {
    if (unit === 'ft_in') {
        const ftStr = row[valPrefix + '_ft'] || '';
        const inStr = row[valPrefix + '_in'] || '';
        if (ftStr === '' && inStr === '') return null;
        
        const ft = parseFloat(ftStr) || 0;
        const inc = parseFloat(inStr) || 0;
        const totalInches = (ft * 12) + inc;
        return totalInches * 25.4;
    } else {
        const val = row[valPrefix];
        if (!val || isNaN(val)) return null;
        return parseFloat(val) * UNIT_CONVERSIONS[unit];
    }
}

function calculateConversions(mm) {
    if (mm === null) return null;
    
    const inches = mm / 25.4;
    
    return {
        mm: mm.toFixed(1),
        cm: (mm / 10).toFixed(2),
        m: (mm / 1000).toFixed(3),
        in: Math.ceil(inches) + ' in',
        ft_in: formatFeetAndInches(inches),
        yd_ft_in: formatYardFeetInches(inches)
    };
}

function renderRows(preserveScroll = false) {
    const container = document.getElementById('rows-container');
    container.innerHTML = '';

    // Calculate total area across ALL rows in the background
    let totalAreaSqM = 0;
    let totalAreaSqFt = 0;
    let completedRowsWithArea = 0;

    rows.forEach(r => {
        const m1 = getEffectiveValueInMm(r, 'val1', r.unit1);
        const m2 = getEffectiveValueInMm(r, 'val2', r.unit2);
        if (m1 !== null && m2 !== null) {
            const sqMm = m1 * m2;
            const sqM = sqMm / 1000000;
            const sqFt = sqM * 10.7639;
            totalAreaSqM += sqM;
            totalAreaSqFt += sqFt;
            completedRowsWithArea++;
        }
    });

    // Update TOP running total area overlay banner
    const totalContainer = document.getElementById('total-area-container');
    const appContainer = document.querySelector('.app-container');

    if (completedRowsWithArea > 0) {
        totalContainer.style.display = 'block';
        if (appContainer) appContainer.classList.remove('no-top-bar');
        document.getElementById('total-area-sqm').innerText = totalAreaSqM.toFixed(3);
        document.getElementById('total-area-sqft').innerText = totalAreaSqFt.toFixed(3);
        
        const totalRowsCountEl = document.getElementById('total-rows-count');
        if (totalRowsCountEl) {
            totalRowsCountEl.innerText = `${completedRowsWithArea} of ${rows.length} ${rows.length === 1 ? 'Row' : 'Rows'}`;
        }
    } else {
        totalContainer.style.display = 'none';
        if (appContainer) appContainer.classList.add('no-top-bar');
    }

    if (currentPageIndex < 0) currentPageIndex = 0;
    if (currentPageIndex >= rows.length) currentPageIndex = rows.length - 1;

    // 1. Pagination Navigation Bar (Top of Row Cards)
    const paginationBar = document.createElement('div');
    paginationBar.className = 'pagination-bar';
    paginationBar.innerHTML = `
        <button id="btn-prev-page" class="btn-nav-page" ${currentPageIndex === 0 ? 'disabled' : ''} onclick="goToPage(${currentPageIndex - 1})" aria-label="Previous Row">
            ◀ Prev Row
        </button>
        <div class="page-indicator-badge">
            <span id="page-main-text" class="page-main-text">Row ${currentPageIndex + 1} of ${rows.length}</span>
            <span id="page-sub-text" class="page-sub-text">Page ${currentPageIndex + 1}</span>
        </div>
        <button id="btn-next-page" class="btn-nav-page" ${currentPageIndex === rows.length - 1 ? 'disabled' : ''} onclick="goToPage(${currentPageIndex + 1})" aria-label="Next Row">
            Next Row ▶
        </button>
    `;
    container.appendChild(paginationBar);

    // 2. Horizontal Scrollable Carousel (Holds All Rows as Slides)
    const carousel = document.createElement('div');
    carousel.className = 'rows-carousel';
    carousel.id = 'rows-carousel';

    const unitOptions = ['mm', 'cm', 'm', 'in', 'ft', 'yd', 'ft_in'];
    const formatUnitText = u => u === 'ft_in' ? 'ft & in' : u;

    rows.forEach((row, idx) => {
        const rowNum = idx + 1;
        const rowSlide = document.createElement('div');
        rowSlide.className = 'row-card-page';
        rowSlide.id = `row-slide-${row.id}`;
        rowSlide.dataset.index = idx;

        const mm1 = getEffectiveValueInMm(row, 'val1', row.unit1);
        const mm2 = getEffectiveValueInMm(row, 'val2', row.unit2);
        const hasBothValues = mm1 !== null && mm2 !== null;
        const hasAnyValue = mm1 !== null || mm2 !== null;

        // Tier 1: Area Output (Horizontal bar with Square Meters & Square Feet side-by-side)
        let tier1AreaHtml = '';
        if (hasBothValues) {
            const areaSqMm = mm1 * mm2;
            const areaSqM = areaSqMm / 1000000;
            const areaSqFt = areaSqM * 10.7639;

            tier1AreaHtml = `
                <div class="area-panel">
                    <div class="area-panel-header">
                        <span style="font-size: 1.1rem;">📐</span>
                        <h3>Row ${rowNum} Area</h3>
                    </div>
                    <div class="area-metrics-horizontal">
                        <div class="area-card-metric">
                            <div class="area-metric-label">Square Meters</div>
                            <div class="area-value">${areaSqM.toFixed(3)} <span class="area-unit">sq m</span></div>
                        </div>
                        <div class="area-card-metric">
                            <div class="area-metric-label">Square Feet</div>
                            <div class="area-value">${areaSqFt.toFixed(3)} <span class="area-unit">sq ft</span></div>
                        </div>
                    </div>
                </div>
            `;
        } else if (hasAnyValue) {
            tier1AreaHtml = `
                <div class="area-placeholder">
                    <div>Enter both <strong>Width</strong> and <strong>Length</strong> to calculate the area for Row ${rowNum}.</div>
                </div>
            `;
        }

        // Tier 2: Conversions Output (Two columns: Width on left, Length on right side-by-side)
        const conversions1 = calculateConversions(mm1);
        let conv1Html = '';
        if (conversions1) {
            conv1Html = `
                <div class="results-panel">
                    <div class="results-panel-header">
                        <h3>Width (${rowNum}) Conversions</h3>
                    </div>
                    <div class="result-grid">
                        <div class="result-item"><div class="result-label">Millimeters</div><div class="result-value">${conversions1.mm} mm</div></div>
                        <div class="result-item"><div class="result-label">Centimeters</div><div class="result-value">${conversions1.cm} cm</div></div>
                        <div class="result-item"><div class="result-label">Meters</div><div class="result-value">${conversions1.m} m</div></div>
                        <div class="result-item"><div class="result-label">Inches</div><div class="result-value">${conversions1.in}</div></div>
                        <div class="result-item full-width"><div class="result-label">Feet & Inches</div><div class="result-value">${conversions1.ft_in}</div></div>
                        <div class="result-item full-width"><div class="result-label">Yards, Feet & Inches</div><div class="result-value">${conversions1.yd_ft_in}</div></div>
                    </div>
                </div>
            `;
        }

        const conversions2 = calculateConversions(mm2);
        let conv2Html = '';
        if (conversions2) {
            conv2Html = `
                <div class="results-panel">
                    <div class="results-panel-header">
                        <h3>Length (${rowNum}) Conversions</h3>
                    </div>
                    <div class="result-grid">
                        <div class="result-item"><div class="result-label">Millimeters</div><div class="result-value">${conversions2.mm} mm</div></div>
                        <div class="result-item"><div class="result-label">Centimeters</div><div class="result-value">${conversions2.cm} cm</div></div>
                        <div class="result-item"><div class="result-label">Meters</div><div class="result-value">${conversions2.m} m</div></div>
                        <div class="result-item"><div class="result-label">Inches</div><div class="result-value">${conversions2.in}</div></div>
                        <div class="result-item full-width"><div class="result-label">Feet & Inches</div><div class="result-value">${conversions2.ft_in}</div></div>
                        <div class="result-item full-width"><div class="result-label">Yards, Feet & Inches</div><div class="result-value">${conversions2.yd_ft_in}</div></div>
                    </div>
                </div>
            `;
        }

        let tier2ConversionsHtml = '';
        if (conv1Html || conv2Html) {
            tier2ConversionsHtml = `
                <div class="conversions-dual-row">
                    ${conv1Html || '<div class="results-panel"><div class="results-panel-header"><h3>Width (' + rowNum + ')</h3></div><p style="font-size:0.8rem; color:#64748b;">Enter width</p></div>'}
                    ${conv2Html || '<div class="results-panel"><div class="results-panel-header"><h3>Length (' + rowNum + ')</h3></div><p style="font-size:0.8rem; color:#64748b;">Enter length</p></div>'}
                </div>
            `;
        }

        let resultsSectionHtml = '';
        if (hasAnyValue) {
            resultsSectionHtml = `
                <div class="row-results-tiers">
                    ${tier1AreaHtml}
                    ${tier2ConversionsHtml}
                </div>
            `;
        }

        function getInputHtml(valPrefix, unitField) {
            const currentUnit = row[unitField];
            const selectHtml = `
                <select onchange="updateRow(${row.id}, '${unitField}', this.value)" aria-label="Select unit">
                    ${unitOptions.map(u => `<option value="${u}" ${currentUnit === u ? 'selected' : ''}>${formatUnitText(u)}</option>`).join('')}
                </select>
            `;
            
            if (currentUnit === 'ft_in') {
                return `
                    <div class="input-wrapper">
                        <input type="text" readonly placeholder="ft" value="${row[valPrefix + '_ft'] || ''}" onclick="openCalc(${row.id}, '${valPrefix}_ft', this.value)" aria-label="Feet value">
                        <input type="text" readonly placeholder="in" value="${row[valPrefix + '_in'] || ''}" onclick="openCalc(${row.id}, '${valPrefix}_in', this.value)" aria-label="Inches value">
                        ${selectHtml}
                    </div>
                `;
            } else {
                return `
                    <div class="input-wrapper">
                        <input type="text" readonly placeholder="Tap to enter" value="${row[valPrefix] || ''}" onclick="openCalc(${row.id}, '${valPrefix}', this.value)" aria-label="Measurement value">
                        ${selectHtml}
                    </div>
                `;
            }
        }

        rowSlide.innerHTML = `
            <div class="row-header">
                <div class="row-badge">
                    <span class="row-num-tag">Row ${rowNum}</span>
                    <span class="row-status-text">${hasBothValues ? '✓ Area Calculated' : 'Enter Width & Length'}</span>
                </div>
                ${rows.length > 1 ? `<button class="btn danger" onclick="removeRow(${row.id})">✕ Delete Row</button>` : ''}
            </div>
            
            <div class="input-group-container">
                <div class="input-group">
                    <label><span>Width</span></label>
                    ${getInputHtml('val1', 'unit1')}
                </div>
                <div class="input-group">
                    <label><span>Length</span></label>
                    ${getInputHtml('val2', 'unit2')}
                </div>
            </div>

            ${resultsSectionHtml}

            <div class="row-bottom-actions">
                <button class="btn primary add-row-pagedown" onclick="addRow(true)">
                    <span style="font-size: 1.4rem; line-height: 1;">＋</span> Add New Row (Scroll Right)
                </button>
            </div>
        `;

        carousel.appendChild(rowSlide);
    });

    container.appendChild(carousel);

    // Attach horizontal swipe listener to sync the pagination header
    carousel.addEventListener('scroll', () => {
        if (isScrollingCarousel) return;
        const scrollLeft = carousel.scrollLeft;
        const slideWidth = carousel.offsetWidth;
        if (slideWidth > 0) {
            const detectedIndex = Math.round(scrollLeft / slideWidth);
            if (detectedIndex !== currentPageIndex && detectedIndex >= 0 && detectedIndex < rows.length) {
                currentPageIndex = detectedIndex;
                updatePaginationHeader();
            }
        }
    }, { passive: true });

    if (preserveScroll) {
        requestAnimationFrame(() => {
            const currentSlide = document.getElementById(`row-slide-${rows[currentPageIndex]?.id}`);
            if (currentSlide) {
                currentSlide.scrollIntoView({ inline: 'start', block: 'nearest' });
            }
        });
    }
}

// Calculator Keypad Logic
function setupCalculator() {
    document.querySelectorAll('.calc-btn:not(#calc-enter)').forEach(btn => {
        btn.addEventListener('click', () => {
            triggerHaptic(15);
            const val = btn.getAttribute('data-val');
            handleCalcInput(val);
        });
    });

    document.getElementById('calc-enter').addEventListener('click', () => {
        triggerHaptic(25);
        handleCalcInput('=');
        closeCalc();
    });

    document.getElementById('calc-close').addEventListener('click', () => {
        triggerHaptic(15);
        closeCalc();
    });
}

window.openCalc = function(rowId, field, currentValue) {
    triggerHaptic(20);
    activeInputId = { rowId, field };
    calcValue = currentValue || '0';
    calcOperation = null;
    calcPreviousValue = null;
    updateCalcDisplay();
    document.getElementById('calc-modal').classList.remove('hidden');
};

function closeCalc() {
    document.getElementById('calc-modal').classList.add('hidden');
    activeInputId = null;
}

function handleCalcInput(input) {
    if (['+', '-', '*', '/'].includes(input)) {
        if (calcOperation) {
            calculateCurrent();
        }
        calcPreviousValue = calcValue;
        calcOperation = input;
        calcValue = '0';
    } else if (input === '=') {
        calculateCurrent();
        calcOperation = null;
        calcPreviousValue = null;
    } else if (input === 'C') {
        calcValue = '0';
        calcOperation = null;
        calcPreviousValue = null;
    } else if (input === '.') {
        if (!calcValue.includes('.')) calcValue += '.';
    } else {
        if (calcValue === '0' && input !== '.') {
            calcValue = input;
        } else {
            calcValue += input;
        }
    }
    updateCalcDisplay();

    // Instantly update the input box as we type
    if (activeInputId) {
        updateRow(activeInputId.rowId, activeInputId.field, calcValue);
    }
}

function calculateCurrent() {
    if (!calcOperation || !calcPreviousValue) return;
    const prev = parseFloat(calcPreviousValue);
    const curr = parseFloat(calcValue);
    let result = 0;
    
    switch(calcOperation) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '*': result = prev * curr; break;
        case '/': result = curr !== 0 ? prev / curr : 0; break;
    }
    
    // Whole number check
    calcValue = result % 1 === 0 ? result.toString() : result.toFixed(4).replace(/\.?0+$/, '');
}

function updateCalcDisplay() {
    const display = document.getElementById('calc-display');
    const opDisplay = calcOperation === '*' ? '×' : calcOperation === '/' ? '÷' : calcOperation;
    if (calcOperation && calcPreviousValue) {
        display.innerText = `${calcPreviousValue} ${opDisplay} ${calcValue}`;
    } else {
        display.innerText = calcValue;
    }
}