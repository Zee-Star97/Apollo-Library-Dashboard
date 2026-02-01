# CCSE_Coursework

## 5616032


## Contents

This project contains two directories of code within the parent directory: 'my-app/' - which represents the frontend, and 'flask-stuff' - which represents the backend. Also included are the package files, along with the requirements file. The package files list the dependencies needed for the React project, and can be installed via "npm install" inside the parent project directory. The requirements.txt file lists the packages needed by the code files for the backend, and can be installed via "pip install -r requirements.txt" in the parent directory. It is advised to create a virtual environment first. For convenience, the database will be automatically seeded with some example books upon setup. Users, however, will need to be registered. 

Note: The repository currently includes an already existing instance folder, meaning that the database already has entries for some users, and that the log.txt file already contains a history of logs from its last reset. These can be deleted for a fresh reset. Otherwise, the existing user details can be used for quick login (user1@example.com, securepass1; librarian1@example.com, securepass1; user2@example.com, securepass1). 


## Executing

To start the project, run 'npm start' in the my-app/ directory and 'python3 app.py' in the flask-stuff/ directory. This usually requires two terminal connections each connected to a virtual environment (if present). Or, you could go through the effort of setting up concurrently. Once running, the project should default to running on port 3000 for the frontend and port 5000 for the backend, respectively. If this differs, the variable at the beginning of api.js may need to be adjusted, and/or the port to type into your browser may need to be adjusted. 


## Interacting

Once the browser connection is made, all functions can be interacted with via the web application - through their respective interfaces. An account can be registerd on the login screen, and can then be used to log in. A user account will lead to a restricted dashboard, whilst a librarian account will enable greater functionality. Both accounts can be used to access the book list, retrieve profile information, and logout. However, only the librarian account can be used for inventory management functions - such as creating, updating, and deleting books. Actions are logged in a log.txt file within flask-stuff/instance/ - where the database is also held. The terminal connection for the backend will also display incoming requests during these actions. Aside from the frontend, the backend can also be interacted with directly through the terminal, or through Flasgger which provides a simplified UI for backend requests. This can be reached by navigating to {backend}/apidocs in the browser (e.g. 127.0.0.1:5000/apidocs).


## Terminating

To close the project, hit Ctrl+C in both terminal connections. This should gracefully stop the project from running. 


