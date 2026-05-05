export function validateTaskInput(text) {

  const errorMessage = document.getElementById("error-message");

  if (text.trim() === "") {
    errorMessage.textContent = "Task cannot be empty";
    return false;
  }

  if (text.length > 100) {
    errorMessage.textContent = "Maximum 100 characters allowed";
    return false;
  }

  errorMessage.textContent = "";

  return true;
}