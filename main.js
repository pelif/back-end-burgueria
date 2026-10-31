import App from "./App";
let port = "5000";
new App().app.listen(port, () => {
    console.log(`Server is running in port ${port}`);
});
