## Description

This project contains a dashboard for users of a library management system. Student users are able to browse books and view their profile, while librarian accounts have greater functionality such as adding and deleting books. 

## Requirements

The project requires a number of dependencies to function correctly. Ensure that pip, npm, and Nodejs are installed on the system. Run 'pip install -r requirements.txt' in the flask-stuff directory, and 'npm install' in the my-app directory. This should install all the packages needed. 

## User Login

Existing user details are included in the database and can be used for quick login (user1@example.com, securepass1; librarian1@example.com, securepass1; user2@example.com, securepass1). Provided user details and logs can be removed by deleting the files in flask-stuff/instance/.


## Executing

Run the script.sh file to start the program. Once running, the program should default to running on ports 3000 and 5000 for the frontend and backend, respectively. If this differs, the variable at the beginning of api.js may need to be adjusted, and/or the port to type into your browser may need to be adjusted. Otherwise, you should be able to access the program at http://localhost:3000/


## Interacting

All aspects of the program are accessible through the React user interface. The terminal connection for the backend will also display incoming requests during these actions. The backend can also be interacted with directly through the terminal, or through Flasgger which provides a simplified UI for backend requests. This can be reached by navigating to 127.0.0.1:5000/apidocs in your browser.

## Terminating

To close the project, hit Ctrl+C in the terminal window. 


