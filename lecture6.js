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

// let a1 = 89;
// let a2 = 56;
// console.log(2 + 3);
// console.log(21 - 2);
// console.log(4 * 2);
// console.log(4 / 2);
// console.log(13 % 2);
// console.log(4 ** 2);
// console.log(a1 + a2);

// let a = 5;
// console.log("initail increment post", a++);
// console.log(a);

// let aIncrement = 10;
// console.log("initail increment pre", ++aIncrement);
// console.log(aIncrement);

// let b = 5;
// console.log("initail decrement post", b--);
// console.log(b);

// let bDecrement = 10;
// console.log("initail decrement pre ", ++bDecrement);

// equality

// console.log("double equality", 2 == "2"); //values
// console.log("triple equality", 2 === "2"); //values and type

// console.log("not equal equality", 2 !== "2");

// console.log("greater then", 5 > 3); //values // true

// console.log("less then", 2 < 3); // true

// console.log("greater then", 3 > 3); // false

// console.log("less then", 2 < 2); //false

// console.log("greater then equal", 3 >= 3); //true

// console.log("less then eqaul", 2 <= 2); //true

// logical operators

// console.log(2 === "2" && 30 > 10); // true && true

// true && false ->false

// false && no check  --> false

// console.log(2 == "2" || 30 > 10);

// false || true --> true
// true ||  -->true

// console.log(!2 == "2");

// assignment operator

let x = 5;
console.log("x", x);

//+=

x += 8;
// x=x+8

console.log("x", x);

x -= 2;
// x=x-2

console.log("x", x);

x *= 2;
// x=x*2

console.log("x", x);

x /= 2;
// x=x/2

console.log("x", x);

x %= 2;
// x=x%2

console.log("x", x);

// conditional operator

let v1 = 2 === "2" ? "yes both are equal" : " no both are not equal";
console.log("v1", v1);

// Explicit type conversion changes a value to a type you choose.
console.log(Number("5") + 2); // 7
console.log(String(5)); // "5" (string)
console.log(Boolean(0)); // false
console.log(Boolean("false")); // true (non-empty string)
console.log(Number("hello")); // NaN (Not a Number)

// Implicit type coercion happens automatically, based on the operator.
// With a string and a number, + joins text and - performs subtraction.
console.log("5" + 2); // "52" (string)
console.log("5" - 2); // 3 (number)
console.log(5 == "5"); // true (JavaScript converts "5" to 5)
console.log(5 === "5"); // false (different types)
