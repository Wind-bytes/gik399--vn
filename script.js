const applicationTitle = "Todo-list";
document.title = applicationTitle;

// Create and style the div container for the todo-list
todoListContainer = document.createElement('div');
todoListContainer.style.backgroundColor = 'white'
todoListContainer.style.border = '2px solid brown'
todoListContainer.style.border = '25%'
todoListContainer.style.width = '40vw'
todoListContainer.style.height = '50px'
todoListContainer.id = "todoListContainer"
todoListContainer.style.display = "flex"
todoListContainer.style.justifyContent = 'center';
todoListContainer.style.position = 'absolute';
todoListContainer.style.marginTop = '50px';
todoListContainer.style.paddingBottom = '30px';
todoListContainer.style.left = '50%';
todoListContainer.style.right = '50%';
todoListContainer.style.transform = 'translate(-50%, -50%)';
// Appending the div elemnt to the HTML body
document.body.append(todoListContainer);

// Creating a H1 element and applying styes to it.
titleElement = document.createElement('h1');
titleElement.innerHTML = applicationTitle;
titleElement.style.color = 'brown';
// Appending the H1 elemnt to the divContainer
todoListContainer.append(titleElement);