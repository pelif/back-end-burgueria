import App from "./App"; 

const port = "5000"; 
const application = new App();

application.routes();

application.app.listen(port, () => {
    console.log(`Server is running in port ${port}`);
});