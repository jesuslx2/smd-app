const message = document.querySelector("#message");
const accountsList = document.querySelector("#accounts");
const transactionsBody = document.querySelector("#transactions tbody");
const form = document.querySelector("#new-transaction");

async function callApi(path, options = {}) {
  let response;

  try {
    response = await fetch(API_BASE + path, options);
  } catch {
    throw new Error(
      `No answer from the API at ${API_BASE}: see the browser console`
    );
  }

  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function errorMessage(response) {
  const status = `${response.status} ${response.statusText}`;

  if (!response.headers.get("content-type")?.includes("application/json")) {
    return status;
  }

  const body = await response.json();

  if (typeof body.detail === "string") {
    return `${status}: ${body.detail}`;
  }

  if (Array.isArray(body.detail)) {
    const problems = body.detail.map(
      (problem) => `${problem.loc.join(".")}: ${problem.msg}`
    );
    return `${status}: ${problems.join("; ")}`;
  }

  return status;
}

function showMessage(text, kind) {
  message.textContent = text;
  message.className = kind;
}

async function loadAccounts() {
  const accounts = await callApi("/accounts");
  accountsList.replaceChildren();

  for (const account of accounts) {
    const item = document.createElement("li");
    item.textContent = `${account.name}: ${account.balance}`;
    accountsList.append(item);
  }
}

async function loadTransactions() {
  const transactions = await callApi("/transactions");
  transactionsBody.replaceChildren();

  for (const transaction of transactions.reverse()) {
    const row = document.createElement("tr");

    for (const value of [
      transaction.id,
      transaction.date,
      transaction.account,
      transaction.description,
      transaction.category,
      transaction.amount,
    ]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }

    row.lastElementChild.className = "amount";

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Delete";
    button.addEventListener("click", () =>
      deleteTransaction(transaction.id)
    );

    const cell = document.createElement("td");
    cell.append(button);
    row.append(cell);
    transactionsBody.append(row);
  }
}

async function refresh() {
  try {
    await loadAccounts();
    await loadTransactions();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

async function deleteTransaction(id) {
  try {
    await callApi(`/transactions/${id}`, { method: "DELETE" });
    showMessage(`Deleted transaction ${id}`, "ok");
    await refresh();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const transaction = Object.fromEntries(new FormData(form));

  try {
    const created = await callApi("/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transaction),
    });

    showMessage(`Added transaction ${created.id}`, "ok");
    form.reset();
    await refresh();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

refresh();