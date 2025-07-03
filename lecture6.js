// Sidebar functionality
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
}

// Close sidebar when clicking on overlay
document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("sidebarOverlay");
  if (overlay) {
    overlay.addEventListener("click", toggleSidebar);
  }
});

// Handle sidebar link clicks
document.addEventListener("DOMContentLoaded", function () {
  const sidebarLinks = document.querySelectorAll(".sidebar-link");

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      // Don't close sidebar for disabled links
      if (this.classList.contains("disabled")) {
        e.preventDefault();
        return;
      }

      // Close sidebar when navigating (except for home link)
      if (!this.getAttribute("href").startsWith("#")) {
        setTimeout(() => {
          const sidebar = document.getElementById("sidebar");
          const overlay = document.getElementById("sidebarOverlay");
          if (sidebar && overlay) {
            sidebar.classList.remove("active");
            overlay.classList.remove("active");
          }
        }, 100);
      }
    });
  });
});

// Handle window resize
window.addEventListener("resize", function () {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  if (window.innerWidth > 768 && sidebar && overlay) {
    if (sidebar.classList.contains("active")) {
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
    }
  }
});

// JavaScript Operators Demo
document.addEventListener("DOMContentLoaded", function () {
  console.log("Welcome to JavaScript Lecture 6: JavaScript Operators!");
  console.log("=".repeat(60));

  // Arithmetic Operators Demo
  console.log("\n🔢 ARITHMETIC OPERATORS:");
  console.log("Addition: 5 + 3 =", 5 + 3);
  console.log("Subtraction: 10 - 4 =", 10 - 4);
  console.log("Multiplication: 6 * 7 =", 6 * 7);
  console.log("Division: 20 / 4 =", 20 / 4);
  console.log("Modulus: 17 % 5 =", 17 % 5);
  console.log("Exponentiation: 2 ** 3 =", 2 ** 3);
  console.log("String Concatenation: 'Hello' + ' World' =", "Hello" + " World");

  // Comparison Operators Demo
  console.log("\n⚖️ COMPARISON OPERATORS:");
  console.log("Strict Equality: 5 === 5 =", 5 === 5);
  console.log("Strict Equality: 5 === '5' =", 5 === "5");
  console.log("Strict Inequality: 5 !== '5' =", 5 !== "5");
  console.log("Greater Than: 10 > 5 =", 10 > 5);
  console.log("Less Than: 3 < 8 =", 3 < 8);
  console.log("Greater Than or Equal: 10 >= 10 =", 10 >= 10);
  console.log("Less Than or Equal: 5 <= 8 =", 5 <= 8);

  // Logical Operators Demo
  console.log("\n🔗 LOGICAL OPERATORS:");
  console.log("AND: true && true =", true && true);
  console.log("AND: true && false =", true && false);
  console.log("OR: true || false =", true || false);
  console.log("OR: false || false =", false || false);
  console.log("NOT: !true =", !true);
  console.log("NOT: !false =", !false);

  // Assignment Operators Demo
  console.log("\n📝 ASSIGNMENT OPERATORS:");
  let x = 10;
  console.log("Initial value: x =", x);
  x += 5;
  console.log("After x += 5: x =", x);
  x -= 3;
  console.log("After x -= 3: x =", x);
  x *= 2;
  console.log("After x *= 2: x =", x);
  x /= 4;
  console.log("After x /= 4: x =", x);
  x %= 3;
  console.log("After x %= 3: x =", x);

  // Increment/Decrement Demo
  console.log("\n📊 INCREMENT/DECREMENT OPERATORS:");
  let y = 5;
  console.log("Initial value: y =", y);
  console.log("Pre-increment: ++y =", ++y);
  console.log("Post-increment: y++ =", y++);
  console.log("After post-increment: y =", y);
  console.log("Pre-decrement: --y =", --y);
  console.log("Post-decrement: y-- =", y--);
  console.log("After post-decrement: y =", y);

  // Ternary Operator Demo
  console.log("\n❓ TERNARY OPERATOR:");
  let age = 20;
  let status = age >= 18 ? "Adult" : "Minor";
  console.log(`Age: ${age}, Status: ${status}`);

  let score = 85;
  let grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
  console.log(`Score: ${score}, Grade: ${grade}`);

  console.log(
    "\n✅ Check your browser console to see these operators in action!"
  );
  console.log("Try modifying the examples above and run them yourself!");
});

// Interactive Operator Calculator
function demonstrateOperators() {
  console.log("\n🧮 INTERACTIVE OPERATOR DEMONSTRATIONS:");

  // Demonstrate type coercion
  console.log("\n🔄 TYPE COERCION EXAMPLES:");
  console.log("'5' + 3 =", "5" + 3, "(String concatenation)");
  console.log("'5' - 3 =", "5" - 3, "(Numeric subtraction)");
  console.log("'5' * 3 =", "5" * 3, "(Numeric multiplication)");
  console.log("'5' / 3 =", "5" / 3, "(Numeric division)");
  console.log("true + 1 =", true + 1, "(Boolean to number conversion)");
  console.log("false + 1 =", false + 1, "(Boolean to number conversion)");

  // Demonstrate operator precedence
  console.log("\n🎯 OPERATOR PRECEDENCE:");
  console.log("2 + 3 * 4 =", 2 + 3 * 4, "(Multiplication first)");
  console.log("(2 + 3) * 4 =", (2 + 3) * 4, "(Parentheses first)");
  console.log("2 ** 3 * 4 =", 2 ** 3 * 4, "(Exponentiation first)");
  console.log("10 / 2 + 3 =", 10 / 2 + 3, "(Division first)");

  // Demonstrate short-circuit evaluation
  console.log("\n⚡ SHORT-CIRCUIT EVALUATION:");
  console.log("true || (anything) =", true || "this won't be evaluated");
  console.log("false && (anything) =", false && "this won't be evaluated");

  let userName = null;
  let displayName = userName || "Guest";
  console.log(`Username: ${userName}, Display: ${displayName}`);

  let user = { name: "John" };
  user.age && console.log("User has age property");
  user.email || console.log("User doesn't have email property");
}

// Call the demonstration function
document.addEventListener("DOMContentLoaded", demonstrateOperators);

// Add hover effects for operator cards
document.addEventListener("DOMContentLoaded", function () {
  const operatorCards = document.querySelectorAll(".operator-card");

  operatorCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
});

// Add click to copy functionality for code examples
document.addEventListener("DOMContentLoaded", function () {
  const codeBlocks = document.querySelectorAll("code");

  codeBlocks.forEach((code) => {
    code.addEventListener("click", function () {
      // Create a temporary textarea to copy the text
      const textarea = document.createElement("textarea");
      textarea.value = this.textContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      // Show a brief feedback
      const originalText = this.textContent;
      this.textContent = "Copied! ✅";
      setTimeout(() => {
        this.textContent = originalText;
      }, 1000);
    });

    // Add click cursor
    code.style.cursor = "pointer";
    code.title = "Click to copy";
  });
});

// Add smooth scrolling for internal links
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Add animation to operator types overview
document.addEventListener("DOMContentLoaded", function () {
  const operatorTypes = document.querySelectorAll(".operator-type");

  operatorTypes.forEach((type, index) => {
    type.style.opacity = "0";
    type.style.transform = "translateY(20px)";

    setTimeout(() => {
      type.style.transition = "all 0.6s ease";
      type.style.opacity = "1";
      type.style.transform = "translateY(0)";
    }, index * 200);
  });
});

// Console tips for learning
console.log("\n💡 PRO TIPS:");
console.log("1. Always use === instead of == for comparisons");
console.log("2. Use parentheses to make operator precedence clear");
console.log("3. Be careful with type coercion - it can be tricky!");
console.log("4. The ternary operator is great for simple conditions");
console.log("5. Practice with different combinations to master operators");
