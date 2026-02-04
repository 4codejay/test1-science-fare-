// Global Variables
let startTime = null;
let trials = [];
let chart = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Set up event listeners
  document.getElementById('boldSlider').addEventListener('input', updateBoldValue);
  
  // Load saved data from localStorage
  loadSavedData();
  
  // Hide results and timer initially
  document.getElementById('results').style.display = 'none';
  document.getElementById('timerSection').style.display = 'none';
});

// Update the bold percentage display
function updateBoldValue() {
  const value = document.getElementById('boldSlider').value;
  document.getElementById('boldValue').innerText = value + '%';
}

// Convert text to bionic reading format
function bionicify(text, percentage) {
  return text.split(' ').map(word => {
    // Remove any existing HTML tags
    const cleanWord = word.replace(/<[^>]*>/g, '');
    
    if (cleanWord.length === 0) return '';
    if (cleanWord.length === 1) return `<b>${cleanWord}</b>`;
    
    // Calculate how many characters to bold
    let thickness = Math.ceil(cleanWord.length * (percentage / 100));
    thickness = Math.max(1, thickness); // At least 1 character
    thickness = Math.min(cleanWord.length - 1, thickness); // Leave at least 1 unbold
    
    return `<b>${cleanWord.slice(0, thickness)}</b>${cleanWord.slice(thickness)}`;
  }).join(' ');
}

// Start the reading experiment
function startExperiment() {
  const input = document.getElementById('input').value;
  const boldPercent = document.getElementById('boldSlider').value;
  const output = document.getElementById('output');
  
  if (!input.trim()) {
    alert('⚠️ Please enter some text to test!');
    return;
  }
  
  // Convert text to bionic format
  const bionicText = bionicify(input, boldPercent);
  output.innerHTML = bionicText;
  
  // Show and start timer
  const timerSection = document.getElementById('timerSection');
  timerSection.style.display = 'block';
  timerSection.classList.add('active');
  
  startTime = Date.now();
  updateTimer();
}

// Update timer display
function updateTimer() {
  if (!startTime) return;
  
  const elapsed = (Date.now() - startTime) / 1000;
  document.getElementById('timer').innerText = elapsed.toFixed(1) + 's';
  
  // Continue updating if timer is running
  if (startTime) {
    requestAnimationFrame(updateTimer);
  }
}

// Finish reading and calculate results
function finishReading() {
  if (!startTime) {
    alert('⚠️ Please start a reading test first!');
    return;
  }
  
  const endTime = Date.now();
  const timeElapsed = (endTime - startTime) / 1000; // in seconds
  const text = document.getElementById('input').value;
  const wordCount = text.trim().split(/\s+/).length;
  const wpm = Math.round((wordCount / timeElapsed) * 60);
  const boldPercent = parseInt(document.getElementById('boldSlider').value);
  
  // Store trial data
  const trial = {
    timestamp: new Date().toLocaleString(),
    boldPercent: boldPercent,
    wordCount: wordCount,
    timeSeconds: parseFloat(timeElapsed.toFixed(2)),
    wpm: wpm
  };
  
  trials.push(trial);
  
  // Stop timer
  startTime = null;
  
  // Save data
  saveData();
  
  // Show results
  updateResults();
  
  // Show completion message
  showCompletionMessage(wordCount, timeElapsed, wpm, boldPercent);
}

// Show completion message
function showCompletionMessage(wordCount, timeElapsed, wpm, boldPercent) {
  const message = `
    ✅ Reading Complete!
    
    📖 Words: ${wordCount}
    ⏱️ Time: ${timeElapsed.toFixed(2)}s
    🚀 Speed: ${wpm} WPM
    🎯 Bolding: ${boldPercent}%
    
    Your results have been recorded!
  `;
  
  alert(message);
}

// Update results display
function updateResults() {
  const resultsSection = document.getElementById('results');
  resultsSection.style.display = 'block';
  resultsSection.classList.add('active');
  
  if (trials.length === 0) return;
  
  // Calculate statistics
  const totalTrials = trials.length;
  const avgWPM = Math.round(trials.reduce((sum, t) => sum + t.wpm, 0) / totalTrials);
  const bestWPM = Math.max(...trials.map(t => t.wpm));
  
  // Update stat cards
  document.getElementById('totalTrials').innerText = totalTrials;
  document.getElementById('avgWPM').innerText = avgWPM;
  document.getElementById('bestWPM').innerText = bestWPM;
  
  // Update trial log
  updateTrialLog();
  
  // Update chart
  updateChart();
}

// Update trial log display
function updateTrialLog() {
  const logHTML = trials.map((trial, i) => `
    <div class="trial-entry">
      <span><b>Trial ${i + 1}</b> - ${trial.timestamp}</span>
      <span><b>${trial.wpm} WPM</b> @ ${trial.boldPercent}% bold (${trial.timeSeconds}s)</span>
    </div>
  `).reverse().join('');
  
  document.getElementById('trialLog').innerHTML = logHTML || '<p style="text-align:center; color:#999;">No trials recorded yet</p>';
}

// Update chart visualization
function updateChart() {
  const ctx = document.getElementById('resultsChart');
  
  if (!ctx) return;
  
  // Prepare data for chart
  const labels = trials.map((_, i) => `Trial ${i + 1}`);
  const wpmData = trials.map(t => t.wpm);
  const boldData = trials.map(t => t.boldPercent);
  
  // Destroy existing chart if it exists
  if (chart) {
    chart.destroy();
  }
  
  // Create new chart
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Reading Speed (WPM)',
          data: wpmData,
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: true,
          yAxisID: 'y'
        },
        {
          label: 'Bold Percentage (%)',
          data: boldData,
          borderColor: '#f093fb',
          backgroundColor: 'rgba(240, 147, 251, 0.1)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        title: {
          display: true,
          text: 'Reading Speed vs Bold Percentage Over Time',
          font: {
            size: 16,
            weight: 'bold'
          }
        },
        legend: {
          display: true,
          position: 'top',
        },
        tooltip: {
          callbacks: {
            afterLabel: function(context) {
              const index = context.dataIndex;
              const trial = trials[index];
              return `Time: ${trial.timeSeconds}s`;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'Words Per Minute (WPM)'
          },
          beginAtZero: true
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: 'Bold Percentage (%)'
          },
          min: 0,
          max: 100,
          grid: {
            drawOnChartArea: false,
          },
        }
      }
    }
  });
}

// Show normal text (non-bionic)
function showNormal() {
  const input = document.getElementById('input').value;
  document.getElementById('output').innerText = input;
  
  // Hide timer
  const timerSection = document.getElementById('timerSection');
  timerSection.style.display = 'none';
  timerSection.classList.remove('active');
  
  // Stop timer
  startTime = null;
}

// Clear all data
function clearData() {
  if (trials.length === 0) {
    alert('ℹ️ No data to clear!');
    return;
  }
  
  if (confirm('⚠️ Are you sure you want to clear all experiment data?\n\nThis action cannot be undone.')) {
    trials = [];
    
    // Clear localStorage
    localStorage.removeItem('bionicTrials');
    
    // Hide results
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'none';
    resultsSection.classList.remove('active');
    
    // Hide timer
    const timerSection = document.getElementById('timerSection');
    timerSection.style.display = 'none';
    timerSection.classList.remove('active');
    
    // Destroy chart
    if (chart) {
      chart.destroy();
      chart = null;
    }
    
    // Stop timer
    startTime = null;
    
    alert('✅ All data has been cleared!');
  }
}

// Export data as CSV
function exportData() {
  if (trials.length === 0) {
    alert('⚠️ No data to export!');
    return;
  }
  
  // Create CSV header
  let csv = 'Trial Number,Timestamp,Bold Percentage (%),Word Count,Time (seconds),Reading Speed (WPM)\n';
  
  // Add data rows
  trials.forEach((trial, i) => {
    csv += `${i + 1},"${trial.timestamp}",${trial.boldPercent},${trial.wordCount},${trial.timeSeconds},${trial.wpm}\n`;
  });
  
  // Create download link
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `bionic_reading_experiment_${new Date().toISOString().split('T')[0]}.csv`;
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
  
  alert('✅ Data exported successfully!');
}

// Export chart as image
function exportChart() {
  if (!chart) {
    alert('⚠️ No chart to export! Run some trials first.');
    return;
  }
  
  // Get chart as image
  const url = chart.toBase64Image();
  const link = document.createElement('a');
  link.href = url;
  link.download = `bionic_reading_chart_${new Date().toISOString().split('T')[0]}.png`;
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  alert('✅ Chart exported successfully!');
}

// Save data to localStorage
function saveData() {
  try {
    localStorage.setItem('bionicTrials', JSON.stringify(trials));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

// Load data from localStorage
function loadSavedData() {
  try {
    const saved = localStorage.getItem('bionicTrials');
    if (saved) {
      trials = JSON.parse(saved);
      if (trials.length > 0) {
        updateResults();
      }
    }
  } catch (error) {
    console.error('Error loading data:', error);
    trials = [];
  }
}

// Calculate optimal bold percentage (for science fair analysis)
function calculateOptimalBoldPercentage() {
  if (trials.length === 0) {
    return null;
  }
  
  // Group trials by bold percentage and calculate average WPM
  const groupedData = {};
  
  trials.forEach(trial => {
    const percent = trial.boldPercent;
    if (!groupedData[percent]) {
      groupedData[percent] = {
        totalWPM: 0,
        count: 0
      };
    }
    groupedData[percent].totalWPM += trial.wpm;
    groupedData[percent].count += 1;
  });
  
  // Find percentage with highest average WPM
  let maxAvgWPM = 0;
  let optimalPercent = 0;
  
  Object.keys(groupedData).forEach(percent => {
    const avgWPM = groupedData[percent].totalWPM / groupedData[percent].count;
    if (avgWPM > maxAvgWPM) {
      maxAvgWPM = avgWPM;
      optimalPercent = parseInt(percent);
    }
  });
  
  return {
    percentage: optimalPercent,
    avgWPM: Math.round(maxAvgWPM)
  };
}

// Generate statistical summary (for science fair report)
function generateStatisticalSummary() {
  if (trials.length === 0) {
    return 'No data available';
  }
  
  const wpms = trials.map(t => t.wpm);
  const avg = wpms.reduce((a, b) => a + b, 0) / wpms.length;
  const sorted = [...wpms].sort((a, b) => a - b);
  const median = sorted.length % 2 === 0
    ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    : sorted[Math.floor(sorted.length / 2)];
  
  const variance = wpms.reduce((sum, wpm) => sum + Math.pow(wpm - avg, 2), 0) / wpms.length;
  const stdDev = Math.sqrt(variance);
  
  const optimal = calculateOptimalBoldPercentage();
  
  return {
    totalTrials: trials.length,
    averageWPM: Math.round(avg),
    medianWPM: Math.round(median),
    minWPM: Math.min(...wpms),
    maxWPM: Math.max(...wpms),
    standardDeviation: Math.round(stdDev),
    optimalBoldPercentage: optimal ? optimal.percentage : 'N/A',
    optimalAvgWPM: optimal ? optimal.avgWPM : 'N/A'
  };
}

// Console helper for science fair analysis
console.log('%c🧪 Bionic Reading Lab - Science Fair Edition', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cUse generateStatisticalSummary() in console to get detailed analysis!', 'font-size: 12px; color: #666;');
