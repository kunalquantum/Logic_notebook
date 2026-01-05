/* 
  DARK TECH LOGIC NOTEBOOK
  Visualizer Logic
*/

// =============================================
// DAY 1 VISUALIZER: CODE EXECUTION PIPELINE
// =============================================

const state = {
    astGenerated: false,
    asmGenerated: false,
    bytesGenerated: false,
    cpuCycleRunning: false
};

// 1. GENERATE AST
function generateAST() {
    const astDisplay = document.getElementById('ast-display');
    astDisplay.innerHTML = ''; // Clear previous

    const treeData = [
        { type: 'Assignment', content: '=' },
        { type: 'Variable', content: 'x', parent: 'Assignment' },
        { type: 'Operation', content: '+', parent: 'Assignment' },
        { type: 'Variable', content: 'x', parent: 'Operation' },
        { type: 'Literal', content: '1', parent: 'Operation' }
    ];

    // Simulate recursive render
    let delay = 0;

    // Root
    setTimeout(() => {
        astDisplay.innerHTML += `<div class="tree-node" style="color:var(--neon-purple)">Assignment (=)</div>`;
    }, delay += 200);

    // Children
    setTimeout(() => {
        astDisplay.innerHTML += `<div class="tree-node" style="margin-left: 20px">├── Variable (x)</div>`;
    }, delay += 300);

    setTimeout(() => {
        astDisplay.innerHTML += `<div class="tree-node" style="margin-left: 20px">└── Operation (+)</div>`;
    }, delay += 300);

    setTimeout(() => {
        astDisplay.innerHTML += `<div class="tree-node" style="margin-left: 40px">├── Variable (x)</div>`;
    }, delay += 300);

    setTimeout(() => {
        astDisplay.innerHTML += `<div class="tree-node" style="margin-left: 40px; color:var(--neon-cyan)">└── Literal (1)</div>`;
    }, delay += 300);

    state.astGenerated = true;
}

// 2. GENERATE ASSEMBLY
function generateAssembly() {
    if (!state.astGenerated) {
        alert("Please generate AST first!");
        return;
    }

    const asmDisplay = document.getElementById('asm-display');
    asmDisplay.innerHTML = '';

    const lines = [
        "MOV EAX, [x]",
        "ADD EAX, 1",
        "MOV [x], EAX"
    ];

    let delay = 0;
    lines.forEach(line => {
        setTimeout(() => {
            asmDisplay.innerHTML += `<div class="asm-line">${line}</div>`;
        }, delay += 500);
    });

    state.asmGenerated = true;
}

// 3. GENERATE BYTES
function generateBytes() {
    if (!state.asmGenerated) {
        alert("Please generate Assembly first!");
        return;
    }

    const bytesDisplay = document.getElementById('bytes-display');
    bytesDisplay.innerHTML = '';

    // Fake OpCodes
    const bytes = [
        "8B", "05", "00", "10", "00", "00", // MOV ...
        "83", "C0", "01", // ADD ...
        "89", "05", "00", "10", "00", "00" // MOV ...
    ];

    let delay = 0;
    bytes.forEach(byte => {
        setTimeout(() => {
            bytesDisplay.innerHTML += `<div class="byte-block">${byte}</div>`;
        }, delay += 100);
    });

    state.bytesGenerated = true;
}

// 4. RUN CPU CYCLE
function runCPUCycle() {
    if (state.cpuCycleRunning) return;
    state.cpuCycleRunning = true;

    const stages = ['cpu-fetch', 'cpu-decode', 'cpu-execute', 'cpu-write'];
    let currentStage = 0;

    function activateStage() {
        // Reset all
        stages.forEach(id => document.getElementById(id).classList.remove('active-stage'));

        if (currentStage < stages.length) {
            const el = document.getElementById(stages[currentStage]);
            el.classList.add('active-stage');

            // Visual feedback for memory during stages
            const memCheck = document.getElementById('mem-check');
            const regX = document.getElementById('reg-x-val');

            if (memCheck && regX) {
                if (stages[currentStage] === 'cpu-fetch') memCheck.innerText = 'Fetching instruction...';
                if (stages[currentStage] === 'cpu-decode') memCheck.innerText = 'Decoding: ADD 1';
                if (stages[currentStage] === 'cpu-execute') {
                    memCheck.innerText = 'Executing...';
                    regX.style.color = 'yellow';
                }
                if (stages[currentStage] === 'cpu-write') {
                    memCheck.innerText = 'Updating RAM';
                    regX.innerText = '6'; // Update value
                    regX.style.color = 'var(--neon-green)';
                }
            }

            currentStage++;
            setTimeout(activateStage, 1000); // 1 sec per stage
        } else {
            // Finish
            setTimeout(() => {
                stages.forEach(id => document.getElementById(id).classList.remove('active-stage'));
                state.cpuCycleRunning = false;
                const memCheck = document.getElementById('mem-check');
                if (memCheck) memCheck.innerText = 'Idle';
            }, 1000);
        }
    }

    activateStage();
}

// RESET
function resetPipeline() {
    document.getElementById('ast-display').innerHTML = '';
    document.getElementById('asm-display').innerHTML = '';
    document.getElementById('bytes-display').innerHTML = '';

    // Clear styles
    document.querySelectorAll('.cpu-box').forEach(el => el.classList.remove('active-stage'));

    // Reset Memory
    if (document.getElementById('reg-x-val')) {
        document.getElementById('reg-x-val').innerText = '0';
        document.getElementById('reg-x-val').style.color = 'var(--neon-green)';
        document.getElementById('mem-check').innerText = '-';
    }

    state.astGenerated = false;
    state.asmGenerated = false;
    state.bytesGenerated = false;
    state.cpuCycleRunning = false;
}

// =============================================
// DAY 2 VISUALIZER: CONDITIONS
// =============================================

// 1. TRUTH ENGINE
function runTruthEngine() {
    const input = document.getElementById('truth-input').value;
    const items = input.split(/(&&|\|\|)/).map(s => s.trim());

    // Very simple parser for demo (only handles true/false and operators)
    // REAL WORLD: Use a proper parser. Here we just eval safely-ish
    // We only allow specific tokens.
    if (!/^[truefalse\s&|!()]+$/.test(input)) {
        document.getElementById('truth-result').innerText = "Invalid Syntax";
        document.getElementById('truth-result').style.color = "var(--text-muted)";
        return;
    }

    try {
        // Evaluate
        const result = eval(input);
        const resEl = document.getElementById('truth-result');
        if (result === true) {
            resEl.innerText = "TRUE";
            resEl.style.color = "var(--neon-green)";
        } else {
            resEl.innerText = "FALSE";
            resEl.style.color = "var(--neon-red)";
        }
    } catch (e) {
        document.getElementById('truth-result').innerText = "Error";
    }
}

// 2. BRANCH VISUALIZER
let conditionX = 5;

function toggleCondition() {
    conditionX = (conditionX === 5) ? 15 : 5;
    document.getElementById('condition-status').innerText = `x = ${conditionX}`;
    document.getElementById('diamond').style.borderColor = "var(--neon-purple)";

    // Reset visual
    document.getElementById('block-true').classList.remove('active-block');
    document.getElementById('block-false').classList.remove('active-block');
}

function runBranch() {
    const ball = document.getElementById('path-ball');
    const blockTrue = document.getElementById('block-true');
    const blockFalse = document.getElementById('block-false');
    const diamond = document.getElementById('diamond');

    // Reset
    ball.style.display = 'block';
    ball.style.animation = 'none';
    blockTrue.classList.remove('active-block');
    blockFalse.classList.remove('active-block');

    // Highlight diamond
    diamond.style.borderColor = "var(--neon-cyan)";
    diamond.style.boxShadow = "0 0 15px var(--neon-cyan)";

    // Trigger Reflow
    void ball.offsetWidth;

    if (conditionX > 10) {
        // True Path (Left)
        ball.style.animation = 'moveLeft 1s forwards';

        setTimeout(() => {
            blockTrue.classList.add('active-block');
            diamond.style.borderColor = "var(--neon-purple)";
            diamond.style.boxShadow = "none";
        }, 1000);
    } else {
        // False Path (Right)
        ball.style.animation = 'moveRight 1s forwards';

        setTimeout(() => {
            blockFalse.classList.add('active-block');
            diamond.style.borderColor = "var(--neon-purple)";
            diamond.style.boxShadow = "none";
        }, 1000);
    }

    setTimeout(() => {
        ball.style.display = 'none';
    }, 1500);
}

// 3. DEBUG SIMULATOR
function debugLine(el, isError) {
    // Reset all
    document.querySelectorAll('.debug-line').forEach(d => {
        d.style.background = 'transparent';
        d.style.color = '#ccc';
    });

    if (isError) {
        el.style.background = 'rgba(255, 59, 59, 0.2)';
        el.style.color = 'var(--neon-red)';
        document.getElementById('debug-msg').innerText = "BUG FOUND! Assignment '=' used inside 'if'. Use '==' for logic.";
    } else {
        el.style.background = 'rgba(0, 245, 255, 0.1)';
        document.getElementById('debug-msg').innerText = "This line is correct.";
        document.getElementById('debug-msg').style.color = "var(--neon-cyan)";
    }
}

// =============================================
// DAY 3 VISUALIZER: LOOPS
// =============================================

let loopState = {
    i: null,
    stage: 0, // 0: Idle, 1: Init, 2: Check, 3: Body, 4: Inc
    isRunning: false,
    interval: null
};

function updateLoopVisuals(stageId) {
    // dim all
    ['loop-init', 'loop-cond', 'loop-body', 'loop-inc'].forEach(id => {
        document.getElementById(id).classList.remove('active-stage');
    });

    // highlight one
    if (stageId) {
        document.getElementById(stageId).classList.add('active-stage');
    }

    // update counter
    const val = loopState.i === null ? '?' : loopState.i;
    document.getElementById('loop-counter').innerText = `i = ${val}`;
}

function startLoop() {
    if (loopState.isRunning) return;
    resetLoop();
    loopState.isRunning = true;
    autoStepLoop();
}

function autoStepLoop() {
    if (!loopState.isRunning) return;
    stepLoop();
    // Schedule next
    if (loopState.isRunning) {
        loopState.interval = setTimeout(autoStepLoop, 1500);
    }
}

function stepLoop() {
    // 0 -> Init
    if (loopState.stage === 0) {
        loopState.stage = 1;
        loopState.i = 0;
        updateLoopVisuals('loop-init');
    }
    // Init -> Check
    else if (loopState.stage === 1) {
        loopState.stage = 2;
        updateLoopVisuals('loop-cond');
    }
    // Check -> Body (if true) or End (if false)
    else if (loopState.stage === 2) {
        if (loopState.i < 3) {
            loopState.stage = 3;
            updateLoopVisuals('loop-body');
            addTraceRow(loopState.i, 'i < 3 (TRUE)', '-');
        } else {
            // End
            updateLoopVisuals(null);
            loopState.isRunning = false;
            clearTimeout(loopState.interval);
            addTraceRow(loopState.i, 'i < 3 (FALSE)', 'Loop Ends');
            loopState.stage = 404; // finished state
        }
    }
    // Body -> Inc
    else if (loopState.stage === 3) {
        loopState.stage = 4;
        updateLoopVisuals('loop-inc');
        addTraceRow(loopState.i, '-', `Loop ${loopState.i}`);
    }
    // Inc -> Prioritize Increment logic then back to Check
    else if (loopState.stage === 4) {
        loopState.i++;
        loopState.stage = 2; // Jump back to Check
        updateLoopVisuals('loop-cond');
        document.getElementById('loop-counter').innerText = `i = ${loopState.i}`;
    }
}

function addTraceRow(iVal, cond, out) {
    const tbody = document.getElementById('trace-body');
    if (!tbody) return;

    // Clear initial row if first
    if (tbody.innerHTML.includes('Click "Start Loop"')) tbody.innerHTML = '';

    const row = document.createElement('tr');
    row.classList.add('trace-row-active');
    row.innerHTML = `
        <td>${document.querySelectorAll('#trace-body tr').length + 1}</td>
        <td>${iVal}</td>
        <td>${cond}</td>
        <td>${out}</td>
    `;
    tbody.appendChild(row);

    // Scroll to bottom
    const container = document.querySelector('.main-content'); // not exact but ok
}

function resetLoop() {
    loopState = { i: null, stage: 0, isRunning: false, interval: null };
    clearTimeout(loopState.interval);
    document.getElementById('loop-counter').innerText = `i = ?`;
    updateLoopVisuals(null);
    if (document.getElementById('trace-body'))
        document.getElementById('trace-body').innerHTML = '<tr><td colspan="4" style="color:#666">Click "Start Loop" above to trace...</td></tr>';
}

function triggerInfiniteLoop() {
    const warn = document.getElementById('infinite-warning');
    warn.innerHTML = "RUNNING FOREVER...";
    warn.style.color = "var(--text-muted)";

    let dots = 0;
    const interval = setInterval(() => {
        dots++;
        warn.innerText = "RUNNING FOREVER" + ".".repeat(dots % 4);
        if (dots > 10) {
            clearInterval(interval);
            warn.innerHTML = "<strong style='color:var(--neon-red); font-size:1.5rem; text-shadow:0 0 10px red'>CRASH! MEMORY FUll!</strong>";
        }
    }, 200);
}


// =============================================
// DAY 4 VISUALIZER: FUNCTIONS STACK
// =============================================

const stackView = document.getElementById('stack-view');
// Assuming this visualizers.js is loaded on current page, 
// if functions.html is active, stackView won't be null (mostly).
// Better to guard it.

function callFunction(name) {
    if (!document.getElementById('stack-view')) return;

    const stackContainer = document.getElementById('stack-view');

    // Create Frame
    const frame = document.createElement('div');
    frame.className = 'stack-frame';

    // Random fake vars
    let vars = "";
    if (name === 'main') vars = "appState: 'ready'";
    else if (name === 'greet') vars = "msg: 'Hello', user: 'Dev'";
    else vars = "x: 10, y: 20";

    frame.innerHTML = `
        <div class="frame-header">
            <span>${name}()</span>
            <span style="font-size:0.7rem; opacity:0.5">Line 1</span>
        </div>
        <div class="frame-vars">
            ${vars}
        </div>
    `;

    stackContainer.appendChild(frame);
}

function returnFunction() {
    if (!document.getElementById('stack-view')) return;
    const stackContainer = document.getElementById('stack-view');

    if (stackContainer.lastElementChild) {
        const frame = stackContainer.lastElementChild;
        frame.classList.add('popping');

        setTimeout(() => {
            if (frame.parentNode) frame.parentNode.removeChild(frame);
        }, 500);
    }
}

function resetStack() {
    if (!document.getElementById('stack-view')) return;
    document.getElementById('stack-view').innerHTML = '';
}

function animateParams() {
    const dotA = document.getElementById('dot-a');
    const dotB = document.getElementById('dot-b');

    // Reset positions
    dotA.style.transition = 'none';
    dotB.style.transition = 'none';
    dotA.style.opacity = '1';
    dotB.style.opacity = '1';
    dotA.style.transform = 'translate(-100px, 0)';
    dotB.style.transform = 'translate(-100px, 0)';

    // Trigger Reflow
    void dotA.offsetWidth;

    // Animate
    dotA.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    dotB.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.2s'; // delay B

    dotA.style.transform = 'translate(100px, 0)';
    dotB.style.transform = 'translate(100px, 0)';

    // Fade out at end
    setTimeout(() => {
        dotA.style.opacity = '0';
        dotB.style.opacity = '0';
    }, 1500);
}


// =============================================
// DAY 5 VISUALIZER: RECURSION
// =============================================

let recCount = 3;
let currentRecStep = 0; // 0=start, 1=call(3), 2=call(2), 3=call(1), 4=return

function stepRecursion() {
    const stack = document.getElementById('rec-stack');
    const status = document.getElementById('rec-status');
    if (!stack) return;

    // We simulate factorial(3)
    // Step 1: Push n=3
    if (currentRecStep === 0) {
        stack.innerHTML += `<div class="rec-frame">factorial(3) waiting...</div>`;
        status.innerHTML = "Called factorial(3). It needs factorial(2)...";
        currentRecStep++;
    }
    // Step 2: Push n=2
    else if (currentRecStep === 1) {
        stack.innerHTML += `<div class="rec-frame">factorial(2) waiting...</div>`;
        status.innerHTML = "Called factorial(2). It needs factorial(1)...";
        currentRecStep++;
    }
    // Step 3: Push n=1 (Base Case)
    else if (currentRecStep === 2) {
        stack.innerHTML += `<div class="rec-frame base-case">factorial(1) = 1</div>`;
        status.innerHTML = "<strong style='color:var(--neon-cyan)'>BASE CASE!</strong> Returning 1.";
        currentRecStep++;
    }
    // Step 4: Unwind
    else if (currentRecStep === 3) {
        // Remove top (1)
        if (stack.lastElementChild) stack.removeChild(stack.lastElementChild);
        // Update top (2)
        if (stack.lastElementChild) {
            stack.lastElementChild.innerHTML = `factorial(2) = 2 * 1 = 2`;
            stack.lastElementChild.classList.add('base-case'); // reuse style for returned
        }
        status.innerHTML = "Returning 2 to factorial(3)...";
        currentRecStep++;
    }
    else if (currentRecStep === 4) {
        // Remove top (2)
        if (stack.lastElementChild) stack.removeChild(stack.lastElementChild);
        // Update top (3)
        if (stack.lastElementChild) {
            stack.lastElementChild.innerHTML = `factorial(3) = 3 * 2 = 6`;
            stack.lastElementChild.classList.add('base-case');
        }
        status.innerHTML = "Final Result: 6";
        currentRecStep++;
    }
    else {
        alert("Recursion finished. Reset to try again.");
    }
}

function triggerOverflow() {
    const stack = document.getElementById('rec-stack');
    if (!stack) return;
    resetRecursion();

    let i = 0;
    const interval = setInterval(() => {
        stack.innerHTML += `<div class="rec-frame overflow">OVERFLOW</div>`;
        stack.scrollTop = stack.scrollHeight; // Auto scroll
        i++;
        if (i > 15) {
            clearInterval(interval);
            document.getElementById('rec-status').innerHTML = "<strong style='color:red'>STACK OVERFLOW ERROR!</strong>";
        }
    }, 100); // Fast push
}

function resetRecursion() {
    const stack = document.getElementById('rec-stack');
    if (stack) stack.innerHTML = '';
    currentRecStep = 0;
    const status = document.getElementById('rec-status');
    if (status) status.innerHTML = 'Click "Step Recurse" to call factorial(3).';
}

// 2. RECURSION TREE
function generateRecTree() {
    const container = document.getElementById('tree-container');
    container.innerHTML = '';

    // Simple mock tree for f(5)
    // 5 -> 4 -> 3 -> 2 -> 1
    const levels = [5, 4, 3, 2, 1];

    let delay = 0;

    levels.forEach((n, index) => {
        setTimeout(() => {
            const node = document.createElement('div');
            node.className = 'tree-node-visual';
            node.innerHTML = `factorial(${n})`;

            if (n === 1) {
                node.innerHTML += " <strong style='color:var(--neon-green)'>[BASE CASE]</strong>";
                node.style.borderColor = "var(--neon-green)";
            }

            container.appendChild(node);

            // Auto scroll
            container.scrollTop = container.scrollHeight;

        }, delay);
        delay += 600;
    });

    setTimeout(() => {
        const resetBtn = document.createElement('button');
        resetBtn.className = "btn btn-small btn-secondary";
        resetBtn.innerText = "Clear Tree";
        resetBtn.onclick = () => container.innerHTML = "<p style='color:#666; font-style:italic;'>Tree will appear here...</p>";
        resetBtn.style.marginTop = "20px";
        resetBtn.classList.add('fade-in');
        container.appendChild(resetBtn);
    }, delay + 500);
}




