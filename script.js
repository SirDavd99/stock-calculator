// ============================================
// TRANSLATIONS
// ============================================
const translations = {
    it: {
        // Header
        title: "LUXI AI - Savings Calculator",
        developer: "developed by Davide Tengattini",
        
        // Investment Bot Card
        investmentBotTitle: "🤖 Calcolatore di Investimento in Borsa",
        botIntro: "💡 Compila i dettagli del tuo investimento qui sotto e il bot AI genererà un'analisi completa, proiezioni dettagliate, raccomandazioni personalizzate e grafici visivi per aiutarti a prendere decisioni di investimento informate.",
        growthCorporationDescription: "Portafoglio di crescita basato su società tecnologiche leader come Apple, Microsoft, Amazon, Alphabet (Google), Tesla, Nvidia e altre aziende con forte potenziale di crescita. Focus su innovazione tecnologica e espansione di mercato.",
        dataDisclaimer: "⚠️ Le informazioni visualizzate, inclusi grafici e diagrammi, sono generate a scopo educativo e sperimentale. I risultati si basano su ipotesi e modelli matematici e non riflettono necessariamente l'andamento reale dei mercati finanziari.",
        localTime: "🕐 Ora Locale",
        
        // Form Labels
        monthlyInvestment: "💰 Investimento Mensile (€)",
        investmentYears: "📅 Anni di Investimento",
        riskProfile: "⚖️ Profilo di Rischio",
        investmentStrategy: "📊 Strategia di Investimento",
        stockCompany: "🏢 Società Azionaria",
        
        // Risk Profiles
        conservative: "Conservativo (3-5% annuo)",
        moderate: "Moderato (5-7% annuo)",
        aggressive: "Aggressivo (7-10% annuo)",
        
        // Strategies
        dca: "Dollar Cost Averaging (DCA)",
        lump: "Investimento Unico",
        monthly: "Investimento Mensile",
        
        // Company
        growth: "Crescita - Azioni di Crescita",
        
        // Button
        analyzeInvestment: "📈 Analizza Investimento",
        
        // Results
        simulationResults: "📊 Risultati della Simulazione",
        monthlyInvestmentLabel: "Investimento Mensile:",
        finalCapital: "Capitale Finale:",
        totalGain: "Guadagno Totale:",
        returnPercentage: "Rendimento %:",
        
        // Bot Recommendations
        botRecommendations: "💡 Raccomandazioni Bot",
        
        // Breakdown
        investmentBreakdown: "📋 Dettaglio Investimento",
        
        // Charts
        timeProjection: "📈 Proiezione Temporale - Onde di Elliott",
        originalChart: "📊 Grafico Originale - Growth Corporation",
        year: "Anno",
        change: "Variazione",
        invested: "Investito",
        gain: "Guadagno",
        month: "Mese",
        price: "Prezzo",
        open: "Apertura",
        close: "Chiusura",
        high: "Massimo",
        low: "Minimo",
        volume: "Volume",
        currentPrice: "Prezzo Corrente:",
        dailyChange: "Variazione 24h:",
        marketCap: "Capitalizzazione di Mercato:",
        
        // Individual Savers
        individualSavings: "💼 Risparmi Individuali",
        totalSaved: "Totale Risparmiato",
        monthly: "Mensile:",
        in1Year: "In 1 anno:",
        in3Years: "In 3 anni:",
        in5Years: "In 5 anni:",
        
        // Timeline
        progressiveSavings: "📅 Risparmi Progressivi fino a 5 Anni",
        totalSavings: "💼 Risparmi totali di tutti gli investitori",
        
        // PC Recommendation
        pcRecommendation: "💻 Per un'esperienza ottimale, ti consigliamo di utilizzare questa applicazione su computer desktop"
    },
    en: {
        // Header
        title: "LUXI AI - Savings Calculator",
        developer: "developed by Davide Tengattini",
        
        // Investment Bot Card
        investmentBotTitle: "🤖 Stock Investment Calculator",
        botIntro: "💡 Fill in your investment details below and the AI bot will generate comprehensive analysis, detailed projections, personalized recommendations, and visual charts to help you make informed investment decisions.",
        growthCorporationDescription: "Growth portfolio based on leading technology companies such as Apple, Microsoft, Amazon, Alphabet (Google), Tesla, Nvidia and other companies with strong growth potential. Focus on technological innovation and market expansion.",
        dataDisclaimer: "⚠️ The information displayed, including charts and diagrams, is generated for educational and experimental purposes. Results are based on assumptions and mathematical models and do not necessarily reflect the actual performance of financial markets.",
        localTime: "🕐 Local Time",
        
        // Form Labels
        monthlyInvestment: "💰 Monthly Investment (€)",
        investmentYears: "📅 Investment Years",
        riskProfile: "⚖️ Risk Profile",
        investmentStrategy: "📊 Investment Strategy",
        stockCompany: "🏢 Stock Company",
        
        // Risk Profiles
        conservative: "Conservative (3-5% annual)",
        moderate: "Moderate (5-7% annual)",
        aggressive: "Aggressive (7-10% annual)",
        
        // Strategies
        dca: "Dollar Cost Averaging (DCA)",
        lump: "Lump Sum Investment",
        monthly: "Monthly Investment",
        
        // Company
        growth: "Growth - Growth Stocks",
        
        // Button
        analyzeInvestment: "📈 Analyze Investment",
        
        // Results
        simulationResults: "📊 Simulation Results",
        monthlyInvestmentLabel: "Monthly Investment:",
        finalCapital: "Final Capital:",
        totalGain: "Total Gain:",
        returnPercentage: "Return %:",
        
        // Bot Recommendations
        botRecommendations: "💡 Bot Recommendations",
        
        // Breakdown
        investmentBreakdown: "📋 Investment Breakdown",
        
        // Charts
        timeProjection: "📈 Time Projection - Elliott Waves",
        originalChart: "📊 Original Chart - Growth Corporation",
        year: "Year",
        change: "Change",
        invested: "Invested",
        gain: "Gain",
        month: "Month",
        price: "Price",
        open: "Open",
        close: "Close",
        high: "High",
        low: "Low",
        volume: "Volume",
        currentPrice: "Current Price:",
        dailyChange: "24h Change:",
        marketCap: "Market Cap:",
        
        // Individual Savers
        individualSavings: "💼 Individual Savings",
        totalSaved: "Total Saved",
        monthly: "Monthly:",
        in1Year: "In 1 year:",
        in3Years: "In 3 years:",
        in5Years: "In 5 years:",
        
        // Timeline
        progressiveSavings: "📅 Progressive Savings up to 5 Years",
        totalSavings: "💼 Total savings of all investors",
        
        // PC Recommendation
        pcRecommendation: "💻 For an optimal experience, we recommend using this application on a desktop computer"
    }
};

// ============================================
// GLOBAL STATE
// ============================================
let currentLanguage = 'it';
let investmentData = null;
let chartUpdateInterval = null;
let lastChartUpdate = null;

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatCurrency(amount) {
    return new Intl.NumberFormat(currentLanguage === 'it' ? 'it-IT' : 'en-GB', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

function formatNumber(num) {
    return new Intl.NumberFormat(currentLanguage === 'it' ? 'it-IT' : 'en-GB').format(num);
}

function formatPercentage(value) {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

function getTranslation(key) {
    return translations[currentLanguage][key] || key;
}

// ============================================
// LANGUAGE SWITCHING
// ============================================
function updateLanguage() {
    const lang = document.getElementById('languageSelect').value;
    currentLanguage = lang;
    
    // Update all text content
    document.querySelector('.investment-bot-card .card-header h2').textContent = getTranslation('investmentBotTitle');
    document.querySelector('.bot-intro p').textContent = getTranslation('botIntro');
    document.getElementById('growthCorporationDescription').textContent = getTranslation('growthCorporationDescription');
    document.getElementById('dataDisclaimerText').textContent = getTranslation('dataDisclaimer');
    document.querySelector('.bot-clock-label').textContent = getTranslation('localTime');
    
    // Update form labels
    document.querySelector('label[for="investmentAmount"]').textContent = getTranslation('monthlyInvestment');
    document.querySelector('label[for="investmentYears"]').textContent = getTranslation('investmentYears');
    document.querySelector('label[for="riskProfile"]').textContent = getTranslation('riskProfile');
    document.querySelector('label[for="investmentStrategy"]').textContent = getTranslation('investmentStrategy');
    document.querySelector('label[for="companyStock"]').textContent = getTranslation('stockCompany');
    
    // Update select options
    const riskSelect = document.getElementById('riskProfile');
    if (riskSelect) {
        riskSelect.querySelector('option[value="conservative"]').textContent = getTranslation('conservative');
        riskSelect.querySelector('option[value="moderate"]').textContent = getTranslation('moderate');
        riskSelect.querySelector('option[value="aggressive"]').textContent = getTranslation('aggressive');
    }
    
    const strategySelect = document.getElementById('investmentStrategy');
    if (strategySelect) {
        strategySelect.querySelector('option[value="lump"]').textContent = getTranslation('lump');
        strategySelect.querySelector('option[value="monthly"]').textContent = getTranslation('monthly');
    }
    
    const companySelect = document.getElementById('companyStock');
    if (companySelect) {
        companySelect.querySelector('option[value="growth"]').textContent = getTranslation('growth');
    }
    
    // Update button
    document.querySelector('.btn-primary').innerHTML = `<span>📈</span> ${getTranslation('analyzeInvestment')}`;
    
    // Update chart titles
    const projectionTitle = document.querySelector('.projection-chart h4');
    if (projectionTitle) {
        projectionTitle.textContent = getTranslation('timeProjection');
    }
    
    const companyChartTitle = document.querySelector('.company-chart-section h4');
    if (companyChartTitle) {
        companyChartTitle.textContent = getTranslation('originalChart');
    }
    
    // Update section titles
    const individualSavingsTitle = document.querySelector('.section-title');
    if (individualSavingsTitle) {
        individualSavingsTitle.textContent = getTranslation('individualSavings');
    }
    
    const timelineTitle = document.querySelector('.timeline-card .card-header h2');
    if (timelineTitle) {
        timelineTitle.textContent = getTranslation('progressiveSavings');
    }
    
    const timelineDescription = document.querySelector('.timeline-description p');
    if (timelineDescription) {
        timelineDescription.textContent = getTranslation('totalSavings');
    }
    
    // Update PC recommendation banner
    const pcBanner = document.querySelector('.pc-recommendation-banner p');
    if (pcBanner) {
        pcBanner.textContent = getTranslation('pcRecommendation');
    }
    
    // Update results section if visible
    if (investmentData) {
        updateResultsDisplay();
    }
}

// ============================================
// CLOCK FUNCTIONALITY
// ============================================
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('botClock').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Update timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    document.getElementById('botTimezone').textContent = timezone;
}

// ============================================
// INVESTMENT CALCULATIONS
// ============================================
function calculateInvestment(amount, years, riskProfile, strategy) {
    const riskRates = {
        conservative: 0.04, // 4% average
        moderate: 0.06,    // 6% average
        aggressive: 0.085   // 8.5% average
    };
    
    const annualRate = riskRates[riskProfile] || 0.06;
    const monthlyRate = annualRate / 12;
    const totalMonths = years * 12;
    
    let totalInvested = 0;
    let finalCapital = 0;
    const yearlyData = [];
    
    if (strategy === 'lump') {
        // Lump sum: invest everything at once
        totalInvested = amount * 12 * years; // Assume monthly amount * 12 months * years as lump sum
        finalCapital = totalInvested * Math.pow(1 + annualRate, years);
    } else if (strategy === 'monthly') {
        // Monthly investment
        totalInvested = amount * totalMonths;
        
        // Calculate compound interest with monthly contributions
        let currentValue = 0;
        for (let month = 1; month <= totalMonths; month++) {
            currentValue = (currentValue + amount) * (1 + monthlyRate);
            
            // Store yearly data
            if (month % 12 === 0) {
                const year = month / 12;
                yearlyData.push({
                    year: year,
                    invested: amount * month,
                    value: currentValue,
                    gain: currentValue - (amount * month),
                    returnPercent: ((currentValue - (amount * month)) / (amount * month)) * 100
                });
            }
        }
        finalCapital = currentValue;
    }
    
    const totalGain = finalCapital - totalInvested;
    const returnPercentage = (totalGain / totalInvested) * 100;
    
    return {
        monthlyInvestment: amount,
        totalInvested,
        finalCapital,
        totalGain,
        returnPercentage,
        annualRate,
        years,
        strategy,
        riskProfile,
        yearlyData
    };
}

// ============================================
// BOT RECOMMENDATIONS
// ============================================
function generateBotRecommendations(data) {
    const messages = [];
    
    // Risk profile recommendation
    if (data.riskProfile === 'conservative') {
        messages.push({
            type: 'info',
            icon: '💡',
            text: currentLanguage === 'it' 
                ? 'Il tuo profilo conservativo è adatto per investimenti a lungo termine con rischio ridotto.'
                : 'Your conservative profile is suitable for long-term investments with reduced risk.'
        });
    } else if (data.riskProfile === 'aggressive') {
        messages.push({
            type: 'warning',
            icon: '⚠️',
            text: currentLanguage === 'it'
                ? 'Il profilo aggressivo offre potenziali rendimenti più alti ma con maggiore volatilità. Assicurati di avere un orizzonte temporale sufficientemente lungo.'
                : 'The aggressive profile offers higher potential returns but with greater volatility. Make sure you have a sufficiently long time horizon.'
        });
    }
    
    // Strategy recommendation
    if (data.strategy === 'monthly') {
        messages.push({
            type: 'success',
            icon: '✅',
            text: currentLanguage === 'it'
                ? 'L\'investimento mensile è una strategia eccellente per ridurre il rischio di timing del mercato.'
                : 'Monthly investment is an excellent strategy to reduce market timing risk.'
        });
    }
    
    // Return percentage recommendation
    if (data.returnPercentage > 50) {
        messages.push({
            type: 'success',
            icon: '🎉',
            text: currentLanguage === 'it'
                ? `Ottimo potenziale di crescita! Con un rendimento del ${data.returnPercentage.toFixed(2)}%, il tuo investimento mostra risultati promettenti.`
                : `Great growth potential! With a return of ${data.returnPercentage.toFixed(2)}%, your investment shows promising results.`
        });
    }
    
    // Time horizon recommendation
    if (data.years >= 10) {
        messages.push({
            type: 'info',
            icon: '📅',
            text: currentLanguage === 'it'
                ? 'Un orizzonte temporale di 10+ anni è ideale per massimizzare i benefici dell\'interesse composto.'
                : 'A time horizon of 10+ years is ideal for maximizing the benefits of compound interest.'
        });
    }
    
    return messages;
}

// ============================================
// DISPLAY RESULTS
// ============================================
function updateResultsDisplay() {
    if (!investmentData) return;
    
    // Update summary
    document.getElementById('monthlyInvestment').textContent = formatCurrency(investmentData.monthlyInvestment);
    document.getElementById('finalCapital').textContent = formatCurrency(investmentData.finalCapital);
    document.getElementById('totalGain').textContent = formatCurrency(investmentData.totalGain);
    document.getElementById('returnPercentage').textContent = formatPercentage(investmentData.returnPercentage);
    
    // Update company info
    const companyInfo = document.getElementById('companyInfo');
    companyInfo.innerHTML = `
        <div class="company-badge">
            <span class="company-name">Growth Corporation</span>
            <span class="company-sector">${currentLanguage === 'it' ? 'Tecnologia' : 'Technology'}</span>
        </div>
    `;
    
    // Update bot recommendations
    const botMessages = document.getElementById('botMessages');
    botMessages.innerHTML = '';
    const recommendations = generateBotRecommendations(investmentData);
    recommendations.forEach(rec => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `bot-message ${rec.type}`;
        messageDiv.innerHTML = `
            <span class="bot-icon">${rec.icon}</span>
            <span class="bot-text">${rec.text}</span>
        `;
        botMessages.appendChild(messageDiv);
    });
    
    // Update breakdown
    updateInvestmentBreakdown();
    
    // Update charts
    drawElliottWaveChart();
    drawCompanyChart();
    
    // Show results
    document.getElementById('investmentResults').style.display = 'block';
}

function updateInvestmentBreakdown() {
    const breakdownGrid = document.getElementById('investmentBreakdown');
    breakdownGrid.innerHTML = '';
    
    if (!investmentData.yearlyData || investmentData.yearlyData.length === 0) {
        // Generate yearly data if not present
        const years = investmentData.years;
        const monthlyAmount = investmentData.monthlyInvestment;
        const monthlyRate = investmentData.annualRate / 12;
        
        for (let year = 1; year <= years; year++) {
            const months = year * 12;
            let currentValue = 0;
            for (let m = 1; m <= months; m++) {
                currentValue = (currentValue + monthlyAmount) * (1 + monthlyRate);
            }
            const invested = monthlyAmount * months;
            const gain = currentValue - invested;
            
            const yearCard = document.createElement('div');
            yearCard.className = 'breakdown-year-card';
            yearCard.innerHTML = `
                <div class="year-header">${getTranslation('year')} ${year}</div>
                <div class="year-details">
                    <div class="year-detail-item">
                        <span class="year-label">${getTranslation('invested')}:</span>
                        <span class="year-value">${formatCurrency(invested)}</span>
                    </div>
                    <div class="year-detail-item">
                        <span class="year-label">${getTranslation('gain')}:</span>
                        <span class="year-value profit">${formatCurrency(gain)}</span>
                    </div>
                    <div class="year-detail-item highlight">
                        <span class="year-label">${getTranslation('change')}:</span>
                        <span class="year-value profit">${formatPercentage((gain / invested) * 100)}</span>
                    </div>
                </div>
            `;
            breakdownGrid.appendChild(yearCard);
        }
    } else {
        investmentData.yearlyData.forEach(data => {
            const yearCard = document.createElement('div');
            yearCard.className = 'breakdown-year-card';
            yearCard.innerHTML = `
                <div class="year-header">${getTranslation('year')} ${data.year}</div>
                <div class="year-details">
                    <div class="year-detail-item">
                        <span class="year-label">${getTranslation('invested')}:</span>
                        <span class="year-value">${formatCurrency(data.invested)}</span>
                    </div>
                    <div class="year-detail-item">
                        <span class="year-label">${getTranslation('gain')}:</span>
                        <span class="year-value profit">${formatCurrency(data.gain)}</span>
                    </div>
                    <div class="year-detail-item highlight">
                        <span class="year-label">${getTranslation('change')}:</span>
                        <span class="year-value profit">${formatPercentage(data.returnPercent)}</span>
                    </div>
                </div>
            `;
            breakdownGrid.appendChild(yearCard);
        });
    }
}

// ============================================
// ELLIOTT WAVE CHART
// ============================================
function drawElliottWaveChart() {
    const svg = document.getElementById('elliottWaveChart');
    if (!svg || !investmentData) return;
    
    const width = svg.clientWidth || 800;
    const height = 400;
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    
    const padding = { top: 40, right: 40, bottom: 60, left: 80 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    // Clear previous content
    svg.innerHTML = '';
    
    // Generate wave data based on investment
    const years = investmentData.years;
    const dataPoints = [];
    const monthlyAmount = investmentData.monthlyInvestment;
    const monthlyRate = investmentData.annualRate / 12;
    
    let currentValue = 0;
    for (let month = 0; month <= years * 12; month++) {
        if (month > 0) {
            currentValue = (currentValue + monthlyAmount) * (1 + monthlyRate);
        }
        const invested = monthlyAmount * month;
        const gain = currentValue - invested;
        dataPoints.push({
            month: month,
            value: currentValue,
            invested: invested,
            gain: gain
        });
    }
    
    // Find min and max values
    const minValue = Math.min(...dataPoints.map(d => d.value));
    const maxValue = Math.max(...dataPoints.map(d => d.value));
    const valueRange = maxValue - minValue || 1;
    
    // Draw grid lines
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        const value = maxValue - (valueRange / 5) * i;
        
        // Grid line
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('class', 'grid-line');
        gridLine.setAttribute('x1', padding.left);
        gridLine.setAttribute('y1', y);
        gridLine.setAttribute('x2', width - padding.right);
        gridLine.setAttribute('y2', y);
        svg.appendChild(gridLine);
        
        // Y-axis label
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('class', 'axis-label');
        label.setAttribute('x', padding.left - 10);
        label.setAttribute('y', y + 5);
        label.setAttribute('text-anchor', 'end');
        label.textContent = formatCurrency(value);
        svg.appendChild(label);
    }
    
    // Draw axes
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('class', 'axis-line');
    xAxis.setAttribute('x1', padding.left);
    xAxis.setAttribute('y1', height - padding.bottom);
    xAxis.setAttribute('x2', width - padding.right);
    xAxis.setAttribute('y2', height - padding.bottom);
    svg.appendChild(xAxis);
    
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('class', 'axis-line');
    yAxis.setAttribute('x1', padding.left);
    yAxis.setAttribute('y1', padding.top);
    yAxis.setAttribute('x2', padding.left);
    yAxis.setAttribute('y2', height - padding.bottom);
    svg.appendChild(yAxis);
    
    // Draw wave path
    const pathData = dataPoints.map((point, index) => {
        const x = padding.left + (chartWidth / (dataPoints.length - 1)) * index;
        const y = padding.top + chartHeight - ((point.value - minValue) / valueRange) * chartHeight;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
    
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('class', 'wave-path');
    path.setAttribute('d', pathData);
    path.setAttribute('stroke', '#1a2332');
    path.setAttribute('stroke-width', '3');
    path.setAttribute('fill', 'none');
    svg.appendChild(path);
    
    // Draw data points
    dataPoints.forEach((point, index) => {
        const x = padding.left + (chartWidth / (dataPoints.length - 1)) * index;
        const y = padding.top + chartHeight - ((point.value - minValue) / valueRange) * chartHeight;
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('class', 'wave-point');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', '4');
        circle.setAttribute('fill', '#1a2332');
        circle.setAttribute('data-index', index);
        svg.appendChild(circle);
    });
    
    // X-axis labels (years)
    for (let year = 0; year <= years; year++) {
        const x = padding.left + (chartWidth / years) * year;
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('class', 'axis-label');
        label.setAttribute('x', x);
        label.setAttribute('y', height - padding.bottom + 20);
        label.setAttribute('text-anchor', 'middle');
        label.textContent = year;
        svg.appendChild(label);
    }
    
    // Setup slider
    const slider = document.getElementById('waveTimeSlider');
    slider.max = dataPoints.length - 1;
    slider.value = 0;
    
    slider.addEventListener('input', (e) => {
        const index = parseInt(e.target.value);
        const point = dataPoints[index];
        const year = Math.floor(point.month / 12);
        const monthInYear = point.month % 12;
        
        document.getElementById('waveTimeLabel').textContent = `${getTranslation('year')}: ${year}`;
        document.getElementById('waveChangeLabel').textContent = `${getTranslation('change')}: ${formatPercentage((point.gain / point.invested) * 100)}`;
        document.getElementById('waveInvestedLabel').textContent = `${getTranslation('invested')}: ${formatCurrency(point.invested)}`;
        document.getElementById('waveGainLabel').textContent = `${getTranslation('gain')}: ${formatCurrency(point.gain)}`;
    });
}

// ============================================
// COMPANY CHART
// ============================================
function drawCompanyChart() {
    const svg = document.getElementById('growthCompanyChart');
    if (!svg || !investmentData) return;
    
    const width = svg.clientWidth || 800;
    const height = 400;
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    
    const padding = { top: 40, right: 40, bottom: 60, left: 80 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    // Clear previous content
    svg.innerHTML = '';
    
    // Generate simulated stock data
    const months = 12;
    const basePrice = 100;
    const dataPoints = [];
    
    for (let month = 0; month < months; month++) {
        // Simulate price movement with some volatility
        const volatility = 0.02;
        const trend = investmentData.annualRate / 12;
        const randomFactor = (Math.random() - 0.5) * volatility;
        const priceChange = trend + randomFactor;
        
        const open = month === 0 ? basePrice : dataPoints[month - 1].close;
        const close = open * (1 + priceChange);
        const high = Math.max(open, close) * (1 + Math.abs(randomFactor) * 0.5);
        const low = Math.min(open, close) * (1 - Math.abs(randomFactor) * 0.5);
        const volume = 1000000 + Math.random() * 500000;
        
        dataPoints.push({
            month: month,
            open: open,
            high: high,
            low: low,
            close: close,
            volume: volume
        });
    }
    
    // Find min and max prices
    const minPrice = Math.min(...dataPoints.map(d => d.low));
    const maxPrice = Math.max(...dataPoints.map(d => d.high));
    const priceRange = maxPrice - minPrice || 1;
    
    // Draw grid lines
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        const price = maxPrice - (priceRange / 5) * i;
        
        const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        gridLine.setAttribute('class', 'grid-line');
        gridLine.setAttribute('x1', padding.left);
        gridLine.setAttribute('y1', y);
        gridLine.setAttribute('x2', width - padding.right);
        gridLine.setAttribute('y2', y);
        svg.appendChild(gridLine);
        
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('class', 'axis-label');
        label.setAttribute('x', padding.left - 10);
        label.setAttribute('y', y + 5);
        label.setAttribute('text-anchor', 'end');
        label.textContent = formatCurrency(price);
        svg.appendChild(label);
    }
    
    // Draw axes
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('class', 'axis-line');
    xAxis.setAttribute('x1', padding.left);
    xAxis.setAttribute('y1', height - padding.bottom);
    xAxis.setAttribute('x2', width - padding.right);
    xAxis.setAttribute('y2', height - padding.bottom);
    svg.appendChild(xAxis);
    
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('class', 'axis-line');
    yAxis.setAttribute('x1', padding.left);
    yAxis.setAttribute('y1', padding.top);
    yAxis.setAttribute('x2', padding.left);
    yAxis.setAttribute('y2', height - padding.bottom);
    svg.appendChild(yAxis);
    
    // Draw candlesticks
    const monthWidth = chartWidth / months;
    dataPoints.forEach((point, index) => {
        const x = padding.left + (monthWidth * index) + (monthWidth / 2);
        const openY = padding.top + chartHeight - ((point.open - minPrice) / priceRange) * chartHeight;
        const closeY = padding.top + chartHeight - ((point.close - minPrice) / priceRange) * chartHeight;
        const highY = padding.top + chartHeight - ((point.high - minPrice) / priceRange) * chartHeight;
        const lowY = padding.top + chartHeight - ((point.low - minPrice) / priceRange) * chartHeight;
        
        const isUp = point.close >= point.open;
        const color = isUp ? '#27ae60' : '#e74c3c';
        
        // High-Low line
        const hlLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        hlLine.setAttribute('x1', x);
        hlLine.setAttribute('y1', highY);
        hlLine.setAttribute('x2', x);
        hlLine.setAttribute('y2', lowY);
        hlLine.setAttribute('stroke', color);
        hlLine.setAttribute('stroke-width', '2');
        svg.appendChild(hlLine);
        
        // Open-Close box
        const boxHeight = Math.abs(closeY - openY) || 2;
        const boxY = Math.min(openY, closeY);
        const box = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        box.setAttribute('x', x - monthWidth / 4);
        box.setAttribute('y', boxY);
        box.setAttribute('width', monthWidth / 2);
        box.setAttribute('height', boxHeight);
        box.setAttribute('fill', color);
        box.setAttribute('stroke', color);
        box.setAttribute('stroke-width', '1');
        box.setAttribute('class', 'candle');
        box.setAttribute('data-index', index);
        svg.appendChild(box);
    });
    
    // X-axis labels (months)
    const monthNames = currentLanguage === 'it' 
        ? ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic']
        : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    dataPoints.forEach((point, index) => {
        const x = padding.left + (monthWidth * index) + (monthWidth / 2);
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('class', 'axis-label');
        label.setAttribute('x', x);
        label.setAttribute('y', height - padding.bottom + 20);
        label.setAttribute('text-anchor', 'middle');
        label.textContent = monthNames[index];
        svg.appendChild(label);
    });
    
    // Update stats
    const currentPoint = dataPoints[dataPoints.length - 1];
    const firstPoint = dataPoints[0];
    const dailyChange = ((currentPoint.close - firstPoint.close) / firstPoint.close) * 100;
    const totalVolume = dataPoints.reduce((sum, p) => sum + p.volume, 0);
    const avgVolume = totalVolume / dataPoints.length;
    const marketCap = currentPoint.close * 10000000; // Simulated
    
    document.getElementById('currentPrice').textContent = formatCurrency(currentPoint.close);
    document.getElementById('dailyChange').textContent = formatPercentage(dailyChange);
    document.getElementById('volume').textContent = formatNumber(Math.round(avgVolume));
    document.getElementById('marketCap').textContent = formatCurrency(marketCap);
    
    // Setup slider
    const slider = document.getElementById('companyTimeSlider');
    slider.max = dataPoints.length - 1;
    slider.value = dataPoints.length - 1;
    
    slider.addEventListener('input', (e) => {
        const index = parseInt(e.target.value);
        const point = dataPoints[index];
        
        document.getElementById('companyMonthLabel').textContent = `${getTranslation('month')}: ${monthNames[index]}`;
        document.getElementById('companyPriceLabel').textContent = `${getTranslation('price')}: ${formatCurrency(point.close)}`;
        document.getElementById('companyOpenLabel').textContent = `${getTranslation('open')}: ${formatCurrency(point.open)}`;
        document.getElementById('companyCloseLabel').textContent = `${getTranslation('close')}: ${formatCurrency(point.close)}`;
        document.getElementById('companyHighLabel').textContent = `${getTranslation('high')}: ${formatCurrency(point.high)}`;
        document.getElementById('companyLowLabel').textContent = `${getTranslation('low')}: ${formatCurrency(point.low)}`;
        document.getElementById('companyVolumeLabel').textContent = `${getTranslation('volume')}: ${formatNumber(Math.round(point.volume))}`;
        
        const change = index > 0 ? ((point.close - dataPoints[index - 1].close) / dataPoints[index - 1].close) * 100 : 0;
        document.getElementById('companyChangeLabel').textContent = `${getTranslation('change')}: ${formatPercentage(change)}`;
    });
    
    // Update last update time
    lastChartUpdate = new Date();
    updateChartLastUpdate();
}

function updateChartLastUpdate() {
    if (lastChartUpdate) {
        const timeStr = lastChartUpdate.toLocaleTimeString(currentLanguage === 'it' ? 'it-IT' : 'en-GB');
        document.getElementById('growthChartLastUpdate').textContent = 
            currentLanguage === 'it' ? `Ultimo aggiornamento: ${timeStr}` : `Last update: ${timeStr}`;
    }
}

// ============================================
// INDIVIDUAL SAVERS & TIMELINE
// ============================================
function updateIndividualSavers() {
    // This would typically get data from a form or API
    // For now, we'll use sample data
    const savers = [
        { name: 'Persona 1', monthly: 500 },
        { name: 'Persona 2', monthly: 300 },
        { name: 'Persona 3', monthly: 400 },
        { name: 'Persona 4', monthly: 600 }
    ];
    
    savers.forEach((saver, index) => {
        const saverIndex = index + 1;
        document.getElementById(`saverName${saverIndex}`).textContent = saver.name;
        document.getElementById(`saverMonthly${saverIndex}`).textContent = formatCurrency(saver.monthly);
        document.getElementById(`saver1Year${saverIndex}`).textContent = formatCurrency(saver.monthly * 12);
        document.getElementById(`saver3Years${saverIndex}`).textContent = formatCurrency(saver.monthly * 36);
        document.getElementById(`saver5Years${saverIndex}`).textContent = formatCurrency(saver.monthly * 60);
        document.getElementById(`saverTotal${saverIndex}`).textContent = formatCurrency(saver.monthly * 60);
    });
    
    document.getElementById('individualSaversSection').style.display = 'block';
}

function updateTimeline() {
    const timelineGrid = document.getElementById('timelineGrid');
    timelineGrid.innerHTML = '';
    
    // Calculate total savings from all savers
    const totalMonthly = 500 + 300 + 400 + 600; // Sum of all savers
    
    for (let year = 1; year <= 5; year++) {
        const totalSaved = totalMonthly * 12 * year;
        
        const yearCard = document.createElement('div');
        yearCard.className = 'timeline-year-card';
        yearCard.innerHTML = `
            <div class="timeline-year-header">${getTranslation('year')} ${year}</div>
            <div class="timeline-year-amount">${formatCurrency(totalSaved)}</div>
            <div class="timeline-year-label">${getTranslation('totalSaved')}</div>
        `;
        timelineGrid.appendChild(yearCard);
    }
    
    document.getElementById('timelineCard').style.display = 'block';
}

// ============================================
// FORM HANDLING
// ============================================
document.getElementById('investmentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const amount = parseFloat(document.getElementById('investmentAmount').value);
    const years = parseInt(document.getElementById('investmentYears').value);
    const riskProfile = document.getElementById('riskProfile').value;
    const strategy = document.getElementById('investmentStrategy').value;
    
    if (!amount || amount <= 0 || !years || years <= 0) {
        alert(currentLanguage === 'it' 
            ? 'Inserisci valori validi per l\'investimento.'
            : 'Please enter valid investment values.');
        return;
    }
    
    investmentData = calculateInvestment(amount, years, riskProfile, strategy);
    updateResultsDisplay();
    
    // Scroll to results
    document.getElementById('investmentResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Initialize language selector and set initial language
    document.getElementById('languageSelect').addEventListener('change', updateLanguage);
    updateLanguage(); // Set initial language translations
    
    // Initialize individual savers (sample data)
    updateIndividualSavers();
    updateTimeline();
    
    // Check for mobile and show banner
    if (window.innerWidth <= 768) {
        const banner = document.querySelector('.pc-recommendation-banner');
        if (banner) {
            banner.classList.add('show');
            setTimeout(() => {
                banner.classList.remove('show');
                banner.classList.add('hide');
            }, 5000);
        }
    }
    
    // Auto-update company chart every 2 minutes
    chartUpdateInterval = setInterval(() => {
        if (investmentData) {
            drawCompanyChart();
        }
    }, 120000); // 2 minutes
});

// Handle window resize for charts
window.addEventListener('resize', () => {
    if (investmentData) {
        setTimeout(() => {
            drawElliottWaveChart();
            drawCompanyChart();
        }, 100);
    }
});
