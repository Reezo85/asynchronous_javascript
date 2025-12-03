// Task 1: Declare The Task Array and The Interval ID
let oneTimeTasks = [];
let monitoringTaskId = null;

// Task 2: Add One-Time Task Function
function addOneTimeTask(func, delay) {
  oneTimeTasks.push({ func, delay });
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks() {
  for (let task of oneTimeTasks) {
    setTimeout(task.func, task.delay);
  }
}

// Task 4: Start Monitoring Function
function startMonitoring() {
  monitoringTaskId = setInterval(() => {
    console.log("🔍 Monitoring space station conditions...");
  }, 3000);
}

// Task 5: Stop Monitoring Function
function stopMonitoring() {
  clearInterval(monitoringTaskId);
  console.log("🛑 Monitoring stopped.");
}

// Task 6: Start Countdown Function
function startCountdown(duration) {
  let timeLeft = duration;
  const countdownId = setInterval(() => {
    if (timeLeft > 0) {
      console.log(`⏳ Countdown: ${timeLeft} seconds remaining`);
      timeLeft--;
    } else {
      clearInterval(countdownId);
      console.log("🚀 Liftoff!");
    }
  }, 1000);
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission() {
  addOneTimeTask(() => console.log("✅ System check complete."), 2000);
  addOneTimeTask(startMonitoring, 1000);
  addOneTimeTask(stopMonitoring, 10000);
  addOneTimeTask(() => startCountdown(5), 11000);
  runOneTimeTasks();
}

scheduleMission(); // Starts the mission
