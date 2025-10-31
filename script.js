$(document).ready(function () {
  $("#addButton").click(function () {
    addItem();
  });

  $("#itemInput").keypress(function (e) {
    if (e.which === 13) {
      addItem();
    }
  });

  function addItem() {
    const inputValue = $("#itemInput").val().trim();

    if (inputValue === "") {
      showError("Please enter an item before adding!");
    } else {
      const listItem = $('<li class="list-item"></li>');
      const itemText = $('<span class="item-text"></span>').text(inputValue);
      const deleteBtn = $('<button class="delete-btn">Delete</button>');
      listItem.append(itemText);
      listItem.append(deleteBtn);

      listItem.hide();
      $("#itemList").append(listItem);
      listItem.fadeIn(300);
      $("#itemInput").val("");
      $("#itemInput").focus();
    }
  }

  $("#itemList").on("click", ".delete-btn", function () {
    const listItem = $(this).parent();

    listItem.fadeOut(300, function () {
      $(this).remove();
    });
  });

  function showError(message) {
    const errorDiv = $("#errorMessage");

    errorDiv.text(message);

    errorDiv.fadeIn(300);

    // Hide error message after 2 seconds with fade-out
    setTimeout(function () {
      errorDiv.fadeOut(300);
    }, 2000);
  }

  $("#itemInput").focus();
});
