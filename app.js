// 데이터 정의
const budgetData = [
    {"분야": "민생경제 활력", "예산": 33.0, "비중": 15.7, "포퓰리즘위험": 7, "원화영향": -1, "증시영향": 1, "분류": "균형발전"},
    {"분야": "AI 3대 강국", "예산": 25.0, "비중": 11.9, "포퓰리즘위험": 1, "원화영향": 2, "증시영향": 2, "분류": "경제발전"},
    {"분야": "복지 확대", "예산": 24.0, "비중": 11.4, "포퓰리즘위험": 6, "원화영향": -1, "증시영향": 1, "분류": "사회복지"},
    {"분야": "산업 르네상스", "예산": 22.0, "비중": 10.5, "포퓰리즘위험": 1, "원화영향": 2, "증시영향": 2, "분류": "경제발전"},
    {"분야": "인구위기 극복", "예산": 17.0, "비중": 8.1, "포퓰리즘위험": 7, "원화영향": 0, "증시영향": 0, "분류": "사회복지"},
    {"분야": "지역의료·안전투자", "예산": 16.0, "비중": 7.6, "포퓰리즘위험": 2, "원화영향": 1, "증시영향": 1, "분류": "사회복지"},
    {"분야": "자치분권·균형성장", "예산": 15.0, "비중": 7.1, "포퓰리즘위험": 6, "원화영향": 0, "증시영향": 0, "분류": "균형발전"},
    {"분야": "기후위기대응·에너지전환", "예산": 7.0, "비중": 3.3, "포퓰리즘위험": 1, "원화영향": 1, "증시영향": 1, "분류": "경제발전"},
    {"분야": "남북평화공존", "예산": 2.5, "비중": 1.2, "포퓰리즘위험": 4, "원화영향": 1, "증시영향": 1, "분류": "정치안보"},
    {"분야": "공무원·장병 처우개선", "예산": 2.0, "비중": 1.0, "포퓰리즘위험": 5, "원화영향": 0, "증시영향": 0, "분류": "정치안보"}
];

const stockData = [
    {"업종": "ICT·플랫폼", "투자규모": 25.0, "수혜도": 10, "대표종목": "삼성전자, 네이버, 카카오"},
    {"업종": "반도체", "투자규모": 47.0, "수혜도": 9, "대표종목": "SK하이닉스, 삼성전자"},
    {"업종": "2차전지", "투자규모": 22.0, "수혜도": 8, "대표종목": "LG에너지솔루션"},
    {"업종": "제약·바이오", "투자규모": 40.0, "수혜도": 7, "대표종목": "셀트리온, SK바이오"},
    {"업종": "건설", "투자규모": 50.0, "수혜도": 6, "대표종목": "현대건설, DL이앤씨"},
    {"업종": "신재생에너지", "투자규모": 7.0, "수혜도": 6, "대표종목": "한화솔루션, 두산퓨얼셀"},
    {"업종": "금융", "투자규모": 33.0, "수혜도": 6, "대표종목": "KB금융, 신한금융"},
    {"업종": "의료기기", "투자규모": 16.0, "수혜도": 7, "대표종목": "의료기기 관련주"}
];

// 차트 색상 정의
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// 카테고리별 색상 매핑
const categoryColors = {
    "경제발전": "#1FB8CD",
    "사회복지": "#22c55e", 
    "균형발전": "#f97316",
    "정치안보": "#64748b"
};

// 차트 인스턴스 저장
let categoryChart = null;
let stockChart = null;

// DOM이 로드된 후 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeTabs();
    initializeCharts();
    initializeAnalysisTable();
    initializeStocksGrid();
});

// 탭 네비게이션 초기화
function initializeTabs() {
    console.log('Initializing tabs...');
    const tabs = document.querySelectorAll('.nav-tab');
    const contents = document.querySelectorAll('.tab-content');
    
    console.log('Found tabs:', tabs.length);
    console.log('Found content sections:', contents.length);
    
    tabs.forEach((tab, index) => {
        console.log(`Tab ${index}: ${tab.textContent} - data-tab: ${tab.dataset.tab}`);
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            console.log(`Tab clicked: ${tab.dataset.tab}`);
            
            const tabId = tab.dataset.tab;
            
            // 모든 탭과 콘텐츠 비활성화
            tabs.forEach(t => {
                t.classList.remove('active');
            });
            contents.forEach(c => {
                c.classList.remove('active');
            });
            
            // 선택된 탭 활성화
            tab.classList.add('active');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
                console.log(`Activated content section: ${tabId}`);
                
                // 특정 탭에서 차트 재초기화
                if (tabId === 'stocks' && !stockChart) {
                    setTimeout(() => createStockChart(), 100);
                }
            } else {
                console.error(`Content section not found: ${tabId}`);
            }
        });
    });
}

// 차트 초기화
function initializeCharts() {
    console.log('Initializing charts...');
    createCategoryChart();
}

// 카테고리별 예산 차트 생성
function createCategoryChart() {
    const canvas = document.getElementById('categoryChart');
    if (!canvas) {
        console.error('Category chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // 기존 차트 제거
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    // 카테고리별 데이터 집계
    const categoryTotals = {};
    budgetData.forEach(item => {
        if (!categoryTotals[item.분류]) {
            categoryTotals[item.분류] = 0;
        }
        categoryTotals[item.분류] += item.예산;
    });
    
    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);
    const backgroundColors = labels.map(label => categoryColors[label]);
    
    categoryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '투자규모 (조원)',
                data: data,
                backgroundColor: backgroundColors,
                borderColor: backgroundColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y}조원`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '조원';
                        }
                    }
                }
            }
        }
    });
    
    console.log('Category chart created successfully');
}

// 관련주 수혜도 차트 생성
function createStockChart() {
    const canvas = document.getElementById('stockChart');
    if (!canvas) {
        console.error('Stock chart canvas not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // 기존 차트 제거
    if (stockChart) {
        stockChart.destroy();
    }
    
    stockChart = new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: [{
                label: '업종별 수혜 분석',
                data: stockData.map((item, index) => ({
                    x: item.투자규모,
                    y: item.수혜도,
                    r: item.수혜도 * 3,
                    label: item.업종
                })),
                backgroundColor: chartColors.slice(0, stockData.length),
                borderColor: chartColors.slice(0, stockData.length),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            return context[0].raw.label;
                        },
                        label: function(context) {
                            return [
                                `투자규모: ${context.raw.x}조원`,
                                `수혜도: ${context.raw.y}/10`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '투자규모 (조원)'
                    },
                    beginAtZero: true
                },
                y: {
                    title: {
                        display: true,
                        text: '수혜도 (1-10)'
                    },
                    min: 0,
                    max: 10
                }
            }
        }
    });
    
    console.log('Stock chart created successfully');
}

// 분석 테이블 초기화
function initializeAnalysisTable() {
    console.log('Initializing analysis table...');
    const table = document.getElementById('analysisTable');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortBudgetBtn = document.getElementById('sortBudget');
    const sortRiskBtn = document.getElementById('sortRisk');
    
    if (!table || !categoryFilter || !sortBudgetBtn || !sortRiskBtn) {
        console.error('Analysis table elements not found');
        return;
    }
    
    let currentData = [...budgetData];
    
    // 초기 테이블 렌더링
    renderAnalysisTable(currentData);
    
    // 필터 이벤트
    categoryFilter.addEventListener('change', (e) => {
        const selectedCategory = e.target.value;
        console.log(`Category filter changed: ${selectedCategory}`);
        if (selectedCategory) {
            currentData = budgetData.filter(item => item.분류 === selectedCategory);
        } else {
            currentData = [...budgetData];
        }
        renderAnalysisTable(currentData);
    });
    
    // 정렬 이벤트
    sortBudgetBtn.addEventListener('click', () => {
        console.log('Sorting by budget');
        currentData.sort((a, b) => b.예산 - a.예산);
        renderAnalysisTable(currentData);
    });
    
    sortRiskBtn.addEventListener('click', () => {
        console.log('Sorting by risk');
        currentData.sort((a, b) => b.포퓰리즘위험 - a.포퓰리즘위험);
        renderAnalysisTable(currentData);
    });
}

// 분석 테이블 렌더링
function renderAnalysisTable(data) {
    const table = document.getElementById('analysisTable');
    if (!table) return;
    
    // 헤더 생성
    let html = `
        <div class="analysis-row analysis-header">
            <div>분야명</div>
            <div>예산</div>
            <div>비중</div>
            <div>위험도</div>
            <div>원화영향</div>
            <div>증시영향</div>
        </div>
    `;
    
    // 데이터 행 생성
    data.forEach(item => {
        const riskClass = getRiskClass(item.포퓰리즘위험);
        const wonImpact = getImpactDisplay(item.원화영향);
        const stockImpact = getImpactDisplay(item.증시영향);
        
        html += `
            <div class="analysis-row">
                <div class="field-name">${item.분야}</div>
                <div class="budget-amount">${item.예산}조원</div>
                <div>${item.비중}%</div>
                <div>
                    <span class="risk-indicator ${riskClass}">${item.포퓰리즘위험}</span>
                </div>
                <div class="impact-score ${getImpactClass(item.원화영향)}">${wonImpact}</div>
                <div class="impact-score ${getImpactClass(item.증시영향)}">${stockImpact}</div>
            </div>
        `;
    });
    
    table.innerHTML = html;
}

// 위험도 클래스 반환
function getRiskClass(score) {
    if (score >= 7) return 'risk-high';
    if (score >= 4) return 'risk-medium';
    return 'risk-low';
}

// 영향도 표시 문자열 반환
function getImpactDisplay(score) {
    if (score > 0) return `+${score}`;
    if (score < 0) return `${score}`;
    return '0';
}

// 영향도 클래스 반환
function getImpactClass(score) {
    if (score > 0) return 'impact-positive';
    if (score < 0) return 'impact-negative';
    return 'impact-neutral';
}

// 관련주 그리드 초기화
function initializeStocksGrid() {
    console.log('Initializing stocks grid...');
    const grid = document.getElementById('stocksGrid');
    if (!grid) {
        console.error('Stocks grid not found');
        return;
    }
    
    let html = '';
    stockData.forEach(stock => {
        const benefitColor = getBenefitColor(stock.수혜도);
        
        html += `
            <div class="card stock-card">
                <div class="stock-header">
                    <span class="stock-sector">${stock.업종}</span>
                    <span class="benefit-score" style="background-color: ${benefitColor}">
                        수혜도 ${stock.수혜도}/10
                    </span>
                </div>
                <div class="stock-info">
                    <div class="investment-size">투자규모: ${stock.투자규모}조원</div>
                </div>
                <div class="representative-stocks">
                    <strong>대표종목:</strong> ${stock.대표종목}
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
    console.log('Stocks grid initialized');
}

// 수혜도에 따른 색상 반환
function getBenefitColor(score) {
    if (score >= 8) return '#22c55e'; // 높음 - 초록
    if (score >= 6) return '#f59e0b'; // 중간 - 주황
    return '#64748b'; // 낮음 - 회색
}

// 통계 업데이트
function updateStats() {
    const totalBudget = budgetData.reduce((sum, item) => sum + item.예산, 0);
    const maxBudgetItem = budgetData.reduce((max, item) => 
        item.예산 > max.예산 ? item : max
    );
    const avgRisk = budgetData.reduce((sum, item) => sum + item.포퓰리즘위험, 0) / budgetData.length;
    const avgStockImpact = budgetData.reduce((sum, item) => sum + item.증시영향, 0) / budgetData.length;
    
    console.log('Stats calculated:', {
        totalBudget,
        maxBudgetItem: maxBudgetItem.분야,
        avgRisk: avgRisk.toFixed(1),
        avgStockImpact: avgStockImpact.toFixed(1)
    });
}

// 페이지 로드 시 통계 계산
updateStats();