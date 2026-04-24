Hi there this is beginning of documentations

Alll the docs are available in the *docs/* folder itself, in case of anymore confusion do reach out to me immediately.

# How to set up the environment:
1. Im assuming you have Node js and node package manager installed. If you haven't please go to <a href="https://nodejs.org/en/download/">this</a> link and get it installed.
2. Once node js and npm is installed, verify it by running the following code in your command prompt:<br>
   ``
       node -v 
       npm -v
   ``<br> This should give you version names hence confirming your succesfull installation
3. Once npm is installed and now we need to set the environment up, follow the commands below:
4. Fork the repo : Click the fork button in this repo and create your own fork
5. Then in your terminal open your projects folder and run :<br>
   ``
   git clone https://github.com/<YOUR_USERNAME>/doBOTdiy.git 
   ``<br>
6. After getting forked and cloned, go inside that folder using:<br>
   ``
   cd doBOTdiy
   ``<br>
7. Once inside the folder, run:<br>
   ``
git init # Initialises local folder as a git tracked project
   git remote add origin https://github.com/<YOUR_USERNAME>/doBOTdiy.git # Sets the cloud parent of the folder to your fork 
   git remote add upstream https://github.com/DewashishCodes/doBOTdiy.git # Sets the the absolute parent of the folder to main repo.
   ``<br>
8. Now that we have git set up for the project lets move on to setting up the project and get it running
9. Open the folder doBotdiy in your VSCODE (or preferred IDE)
10. In the terminal ensure you are in the folder i.e wors it should be like eg: <C:\Users\Name\Projects\doBOTdiy>
11. Run the command:<br>
``
npm install
``<br>
This will take some time and install all the required packages.
12. After previous command runs succesfully, run:<br>
``
npm start
``<br>
<br>
This should start your project and if it shows correctly in your browser, then you have set up everything right and are ready to begin contributing.
<br>
All the very best for the tasks assigned to you.

    
