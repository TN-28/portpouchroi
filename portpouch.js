document.getElementById('roi-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get input values
    const annualPivInsertions = parseFloat(document.getElementById('piv-insertions').value);
    const annualPatients = parseFloat(document.getElementById('patients').value);
    const baselineFailureRate = parseFloat(document.getElementById('baseline-failure').value) / 100;
    const postFailureRate = parseFloat(document.getElementById('post-failure').value) / 100;
    const costPerReinsertion = parseFloat(document.getElementById('reinsertion-cost').value);
    const extendedStayPct = parseFloat(document.getElementById('extended-stay-pct').value) / 100;
    const costPerBedDay = parseFloat(document.getElementById('bed-day-cost').value);
    const infectionPct = parseFloat(document.getElementById('infection-pct').value) / 100;
    const costPerInfection = parseFloat(document.getElementById('infection-cost').value);
    const portpouchCostPerUnit = parseFloat(document.getElementById('portpouch-cost').value);

    // Calculate failures avoided
    const baselineFailures = annualPivInsertions * baselineFailureRate;
    const postFailures = annualPivInsertions * postFailureRate;
    const failuresAvoided = baselineFailures - postFailures;

    // Savings calculations
    const reinsertionSavings = failuresAvoided * costPerReinsertion;
    const baselineExtendedStays = baselineFailures * extendedStayPct;
    const postExtendedStays = postFailures * extendedStayPct;
    const extendedStaysAvoided = baselineExtendedStays - postExtendedStays;
    const extendedStaySavings = extendedStaysAvoided * costPerBedDay;
    const baselineInfections = baselineFailures * infectionPct;
    const postInfections = postFailures * infectionPct;
    const infectionsAvoided = baselineInfections - postInfections;
    const infectionSavings = infectionsAvoided * costPerInfection;
    const totalSavings = reinsertionSavings + extendedStaySavings + infectionSavings;
    const totalCost = annualPatients * portpouchCostPerUnit;
    const netRoi = totalSavings - totalCost;
    const paybackPeriod = totalSavings > 0 ? (totalCost / totalSavings) * 12 : Infinity;

    // Display results
    document.getElementById('failures-avoided').textContent = Math.round(failuresAvoided).toLocaleString();
    document.getElementById('reinsertion-savings').textContent = Math.round(reinsertionSavings).toLocaleString();
    document.getElementById('extended-stay-savings').textContent = Math.round(extendedStaySavings).toLocaleString();
    document.getElementById('infection-savings').textContent = Math.round(infectionSavings).toLocaleString();
    document.getElementById('total-savings').textContent = Math.round(totalSavings).toLocaleString();
    document.getElementById('total-cost').textContent = Math.round(totalCost).toLocaleString();
    document.getElementById('net-roi').textContent = Math.round(netRoi).toLocaleString();
    document.getElementById('payback-period').textContent = paybackPeriod === Infinity ? 'N/A' : paybackPeriod.toFixed(1);
    document.getElementById('results').style.display = 'block';

    // Create bar chart
    const ctx = document.getElementById('savings-chart').getContext('2d');
    if (window.savingsChart) window.savingsChart.destroy();
    window.savingsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Re-insertion', 'Extended Stay', 'Infection'],
            datasets: [{
                label: 'Savings ($)',
                data: [reinsertionSavings, extendedStaySavings, infectionSavings],
                backgroundColor: ['#005566', '#00A3B3', '#E6E6E6'], // CathCare blue, soft blue, neutral gray
                borderColor: ['#003D4A', '#007D8A', '#B0B0B0'],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true, title: { display: true, text: 'Savings ($)' } }
            },
            plugins: { legend: { display: false } }
        }
    });
});