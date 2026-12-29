class BankAccount {
  #balance;

  constructor(owner, balance = 0) {
    this.owner = owner;
    this.#balance = balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new RangeError("Deposit must be positive");
    this.#balance += amount;
    return this.#balance;
  }

  get balance() {
    return this.#balance;
  }
}

class SavingsAccount extends BankAccount {
  constructor(owner, balance, rate) {
    super(owner, balance);
    this.rate = rate;
  }

  addInterest() {
    return this.deposit(this.balance * this.rate);
  }
}

const output = document.getElementById("class-demo-output");
const depositButton = document.getElementById("class-deposit");
const interestButton = document.getElementById("class-interest");
const protoButton = document.getElementById("class-proto");
const account = new SavingsAccount("Lavi", 1000, 0.05);

function renderAccount(message) {
  output.textContent =
    `${message}\n` +
    `Owner: ${account.owner}\n` +
    `Balance: ${account.balance}\n` +
    `SavingsAccount instance: ${account instanceof SavingsAccount}\n` +
    `BankAccount instance: ${account instanceof BankAccount}`;
}

function renderPrototypeChain() {
  const ownNames = Object.getOwnPropertyNames(account).join(", ");
  output.textContent =
    "Prototype chain\n" +
    `own properties: ${ownNames}\n` +
    `account -> SavingsAccount.prototype: ${
      Object.getPrototypeOf(account) === SavingsAccount.prototype
    }\n` +
    `SavingsAccount.prototype -> BankAccount.prototype: ${
      Object.getPrototypeOf(SavingsAccount.prototype) === BankAccount.prototype
    }\n` +
    `deposit lives on BankAccount.prototype: ${
      account.deposit === BankAccount.prototype.deposit
    }\n` +
    `SavingsAccount -> BankAccount: ${
      Object.getPrototypeOf(SavingsAccount) === BankAccount
    }`;
}

if (output && depositButton && interestButton && protoButton) {
  depositButton.addEventListener("click", () => {
    account.deposit(250);
    renderAccount("Deposited 250");
  });
  interestButton.addEventListener("click", () => {
    account.addInterest();
    renderAccount("Added 5% interest");
  });
  protoButton.addEventListener("click", () => {
    renderPrototypeChain();
  });
  renderAccount("Account opened");
}
