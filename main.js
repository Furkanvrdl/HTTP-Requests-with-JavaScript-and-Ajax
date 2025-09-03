// Function to get ticket data via AJAX
function getTicket(ticketnum) {
    $.ajax({
      url: "https://jscript.rdm/ticketrequest.asp/?ticketnumber=" + ticketnum,
      method: "GET",
      dataType: "json", // assuming the server returns JSON
      success: function(data) {
        // Update HTML elements
        $("#reqDate").text(data.RequestDate);
        $("#empID").text(data.EmployeeID);
        $("#fName").text(data.FirstName);
        $("#lName").text(data.LastName);
        $("#probDesc").text(data.ProblemDescription);
        $("#status").text(data.Status);
        $("#response").text(data.ResponseProvided);
        $("#message").text(""); // clear error message
      },
      error: function(xhr, status, error) {
        $("#message").text("Could not retrieve ticket. Please try again.");
        $("#reqDate, #empID, #fName, #lName, #probDesc, #status, #response").text("");
        console.error("Error retrieving ticket: " + error);
      }
    });
  }
  
  // Event handler for button click
  $(document).ready(function() {
    $("#btnGetTicket").click(function() {
      const ticketNum = $("#ticketNum").val().trim();
      if(ticketNum !== "") {
        getTicket(ticketNum);
      } else {
        $("#message").text("Please enter a ticket number.");
      }
    });
  });
  