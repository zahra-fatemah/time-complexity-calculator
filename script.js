function analyzeCode() {
    const code = document.getElementById("codeInput").value;
    let highlightedCode = code;

    const loopRegex = /(for\s*\(.*?\)|while\s*\(.*?\))/g;
    const loops = [...code.matchAll(loopRegex)];

    let dependentLoops = 0;
    let explanation = [];

    loops.forEach(match => {
        const loopText = match[0];

        if (loopText.includes("/2") || loopText.includes(">>")) {
            explanation.push("Logarithmic loop detected");
            highlightedCode = highlightedCode.replace(
                loopText,
                `<span class="loop">${loopText}</span>`
            );
        }
        else if (loopText.includes("n")) {
            dependentLoops++;
            explanation.push("Loop depends on input size n");

            highlightedCode = highlightedCode.replace(
                loopText,
                `<span class="${dependentLoops > 1 ? "nested" : "loop"}">${loopText}</span>`
            );
        }
        else {
            explanation.push("Constant loop detected");
            highlightedCode = highlightedCode.replace(
                loopText,
                `<span class="constant">${loopText}</span>`
            );
        }
    });

    let complexity = "O(1)";
    if (dependentLoops === 1) complexity = "O(n)";
    else if (dependentLoops === 2) complexity = "O(n²)";
    else if (dependentLoops >= 3) complexity = "O(n³)";

    if (code.includes("/2") || code.includes(">>")) {
        complexity = "O(log n)";
    }

    document.getElementById("highlightedCode").innerHTML = highlightedCode;

    document.getElementById("result").innerHTML = `
        <h3>Estimated Time Complexity: ${complexity}</h3>
        <p><b>Explanation:</b></p>
        <ul>${explanation.map(e => `<li>${e}</li>`).join("")}</ul>
        <p style="color:#facc15;">
            ⚠ This tool uses static rule-based analysis and provides an approximate worst-case complexity.
        </p>
    `;
}
