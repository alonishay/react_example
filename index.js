const element = React.createElement(
    'h1', // type
    {
        className: 'title', // props
        onClick: () => console.log("clicked"),
        style: {fontFamily: "sans-serif", color: 'rgb(255, 100, 100)'}
    } 
    , 'Hello World!'); // children

const container = document.getElementById("root");
root = ReactDOM.createRoot(container);
root.render(element);

const container2 = document.getElementById("root2");
root2 = ReactDOM.createRoot(container2);
root2.render(element);

document.querySelectorAll(".button").forEach(domcontainer => { // only one param, arrow function doesn't need '()'
    const messageId = parseInt(domcontainer.dataset.messageId);
    const root = ReactDOM.createRoot(domcontainer);
    root.render(React.createElement(
        'button',
        {
            onClick: () => {
                console.log(`Liked Message: ${messageId}`)
            }
        },
        'like'
    ))
})