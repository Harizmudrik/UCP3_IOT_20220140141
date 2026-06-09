import Chart from 'chart.js/auto';
import data from './datasensortwoloc.json';

async function fetchAndRenderCharts() {
  try {
    // Extract sensordata array
    const sensordata = data.datasensorreport[0].sensordata;
    
    // Separate data by sensor_id
    const loc1Data = sensordata.filter(d => d.sensor_id === "1");
    const loc2Data = sensordata.filter(d => d.sensor_id === "2");
    
    // Create labels for X-axis (using date format)
    const labels = loc1Data.map(d => {
        const date = new Date(d.timestamp);
        return `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    });

    // 1. Temperature Chart
    new Chart(
      document.getElementById('temperatureChart'),
      {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Location 1 (Sensor 1)',
              data: loc1Data.map(d => d.temperature),
              borderColor: 'rgba(255, 99, 132, 1)',
              backgroundColor: 'rgba(255, 99, 132, 0.2)',
              borderWidth: 2,
              tension: 0.3,
              fill: true
            },
            {
              label: 'Location 2 (Sensor 2)',
              data: loc2Data.map(d => d.temperature),
              borderColor: 'rgba(54, 162, 235, 1)',
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderWidth: 2,
              tension: 0.3,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Temperature (°C)',
              font: { size: 18 }
            }
          },
          scales: {
            y: { beginAtZero: false }
          }
        }
      }
    );

    // 2. Humidity Chart
    new Chart(
      document.getElementById('humidityChart'),
      {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Location 1 (Sensor 1)',
              data: loc1Data.map(d => d.humidity),
              backgroundColor: 'rgba(75, 192, 192, 0.7)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1
            },
            {
              label: 'Location 2 (Sensor 2)',
              data: loc2Data.map(d => d.humidity),
              backgroundColor: 'rgba(255, 159, 64, 0.7)',
              borderColor: 'rgba(255, 159, 64, 1)',
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Humidity (%)',
              font: { size: 18 }
            }
          },
          scales: {
            y: { beginAtZero: false }
          }
        }
      }
    );

    // 3. Pressure Chart
    new Chart(
      document.getElementById('pressureChart'),
      {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Location 1 (Sensor 1)',
              data: loc1Data.map(d => d.pressure),
              borderColor: 'rgba(153, 102, 255, 1)',
              backgroundColor: 'rgba(153, 102, 255, 0.2)',
              borderWidth: 2,
              tension: 0.4,
              borderDash: [5, 5]
            },
            {
              label: 'Location 2 (Sensor 2)',
              data: loc2Data.map(d => d.pressure),
              borderColor: 'rgba(255, 206, 86, 1)',
              backgroundColor: 'rgba(255, 206, 86, 0.2)',
              borderWidth: 2,
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Pressure (hPa)',
              font: { size: 18 }
            }
          },
          scales: {
            y: { beginAtZero: false }
          }
        }
      }
    );

  } catch (error) {
    console.error("Failed to fetch or process data:", error);
    alert("Failed to load sensor data. Check console for details.");
  }
}

fetchAndRenderCharts();