# CCSE_Coursework

## 5616032


## Contents

This project contains two directories of code within the parent directory: 'my-app/' - which represents the frontend, and 'flask-stuff' - which represents the backend. Also included are the package files, along with the requirements file. The package files list the dependencies needed for the React project, and can be installed via "npm install" inside the parent project directory. The requirements.txt file lists the packages needed by the code files for the backend, and can be installed via "pip install -r requirements.txt" in the parent directory. It is advised to create a virtual environment first. 


## Executing

To start the project, run 'npm start' in the my-app/ directory and 'python3 app.py' in the flask-stuff/ directory. This usually requires two terminal connections each connected to a virtual environment (if present). Or, you could go through the effort of setting up concurrently. Once running, the project should default to running on port 3000 for the frontend and port 5000 for the backend, respectively. If this differs, the variable at the beginning of api.js may need to be adjusted, and/or the port to type into your browser may need to be adjusted.  


