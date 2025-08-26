// main.js

// CREATE ELEMENT
$('#create').append("<p>This element was created using jQuery.</p>");

// UPDATE ELEMENT
$('#update').text("This text was updated using jQuery.");

// REMOVE ELEMENT
$('#remove').remove();

// EVENTS
$('button').on('click', function () {
  alert('This event handler was added using jQuery.');
});

// ADD CLASS
$('#add-class').addClass('red');

// REMOVE CLASS
$('#remove-class').removeClass('red');

// AJAX
$.getJSON('data.json', function (data) {
  $("#ajax").text("Name: " + data.name + ", Age: " + data.age);
});
