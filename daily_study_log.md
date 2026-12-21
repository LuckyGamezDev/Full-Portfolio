This is my daily study log that will contain all my notes and logs of the working day. This will have about 520 logs, since that equates to 2 years of working on weekdays!

### FND-01

**27-07-2026:**

I learned how to create an issue template, how to set up a nice looking readme, and how to work with markup in text files to make the layout nicer.

### FND-02

**28-07-2026:**

I learned how to retrieve an element in an enum from its set value (eg. ElementName = 1. Where 1 is the value). I also learned how to check each individual char of a string with the .Any extension function to then check if the string contains any numbers.

**29-07-2026:**

I learned that when returning a static list (in a static class), it returns a reference to that list instead of a copy.

**30-07-2026:**

Today I didn’t necesarilly learn much, but I did make a bunch of progress in my 2 hours of working time. I’m nearing the end of this project, exactly as planned on schedule!

**31-07-2026:**

I learned that when you want to create/write markdown files in C\#, that you can’t just do that within a normal string and write that to a file with the .md extension and syntax. Instead, you need to use an external library (in my case I used Aspose) to be able to configure and create markdown files, which honestly seems very overcomplicated in my opinion, C\# should have the functionality built-in natively. I made nice progress on the project and am near my deadline. My next (and last) session of this project will be polishing everything, mostly the markdown file. The main program is basically fully done and functioning!

**03-08-2026:**

I finished the project with 2 things I was unable to resolve in time. I was unable to implement the markdown file as intended, which I thought was only possible with an external library, but apperantly you can also create markdown files with the StringBuilder class. Secondly I was unable to resolve the bug which shows the index of the todo’s importancy instead of its name.

### WEB-01

**04-08-2026:**

I started working on my webpage portfolio project assignment. I actually find it pretty fun and satisfying to create a webpage of mine! I learned how to use various tags with the help of the official W3Schools.com docs. I found out that, at least creating fairly simple webpages, is pretty simple and easy to do. I will definitely try to make something nice out of this to showcase my portfolio properly! I didn’t encounter problems that made me get stuck yet, so nothing to report.

**05-08-2026:**

I’ve added a lot of text to fill up the website more as preperation for the implementation of the required navigation anchoring. I’m not done yet, since it still isn’t yet scrollable (at least not in fullscreen), but it’s getting close. I’ve learned how to implement tables and got a significantly deeper understanding in how styling works, especially styling elements, like tables, etc. It’s really starting to come clear that HTML is not the thing that’s hard about programming a website, it is actually thinking about how you even want it to look like in the first place and then try to find a way on how to implement exactly that, which, most of the time, requires extensive searching to figure out what element you’re looking for that does that. I did get a little stuck today. I was trying to figure out how to properly implement some layouts, that seperate each section appropriately, I haven’t yet figured out how to do this the way I want to, thus at the top of the site there is an attempt at a ‘top navigation bar’ which resulted in having useless buttons sitting at the top of the page. I definitely need to deepen my research a bit on how to implement verticale and horizontal layouts. I also had a bit of trouble getting the text formatted correctly, for now I’ve put the headers outside of their segments to mostly resolve this issue. I’ve come to a conclusion that this webpage won’t only be for my portfolio, but instead basically everything, basically my personal archive that includes blog posts that I can read in the future to refresh my memory on a certain topic. I think this will be a very worthwhile investment!

**06-08-2026:** abscent

**07-08-2026:**

I was able to add a (functioning) menu bar on the top of the website, though I wasn’t able to make it horizontal for some reason. I’m still very much struggling with layouts, I just can’t figure it out, having led to frustration. I currently want the portfolio section to have a left and right side, with the left side displaying the projects tabel, and the right side some text.

**10-08-2026:**

I was finally able to find out on how to make the portfolio section have a section on the left, and one on the right. I’m nearly done with this assignment, and the only thing currently holding me back is properly implementing the image (logo). I’ve relocated the image to be at the bottom of the page since that is in my opinion a more fitting position, but when it is put there, the ‘sources’ and footer section(s) get pushed down because of the image ‘collider’ box. I need to find a way on how to fix this issue, and essentially make the two bottom sections ignore the box of the image.

**11-08-2026:**

I learned that you can controll the closeness of the next element by adjusting the (bottom) margin of the element above it, which basically acts like a collider. Despite this discovery, I didn’t manage to get the “Sources” section to be pushed up. I don’t bother, because it still looks good the way it looks now. I also wasn’t able to get the top navigation bar to be horizontal, but again, I find it okay the way it is right now. I’ve finished this assignment now and will be moving onto the next one!

### WEB-02

**12-08-2026:**

I’ve started working on this new assignment, which requires me to recreate a basic public website layout. I’ve chosen to do a nice news-article-like card grid. I’ve learned a lot during this first session, and it’s all logged inside the file (for the specific commit on this date). I’ve encountered a bit of a confusion, but it’s too imature to 100% I’m stuck, so I will be looking further into this tommorow, it’s basically me not getting the text of the card to be within the actual card’s (visible) area. There’s also a problem with the scalling of the cards, mostly making them too small for my liking. Today was a very valuable day!

**13-08-2026:**

I made a decent amount of progress, and am essentially already almost done, there’s just this critical bug I’m encountering that makes the text that’s supposed to be in the card be outside of it, on top. I have no idea how to fix this, so it’s going to be a hard time. I did learn a decent amount once again, which is all mentioned in the file like always, examples are: knowing how to round the corners of an element, how to center the contents of a parent, etc.

**14-08-2026:**

I’ve learned that you can literally style the html itself. Also that you can use the \* symbol in the styling area to style all the elements in the entire html. I did use AI because I got stuck with trying to get the text within the cards, and turns out that it had all to do with the relative and absolute positioning of the elements. I’m not exactly sure how to do it yet, because I didn’t ask AI on HOW to do it, but rather what the problem was, which was the positioning. I’ve learned the difference about the relative and absolute position attributes for an element and that an element with an absolute positioning NEEDS to have a parent of some sort that has a relative position (otherwise it will anchor to the most nearby relative position element).

**17-08-2026:**

I learned a lot about scalling elements, especially on how to implement “breakpoints” to scale the screen accordingly toward the device screen size. In my project, I’ve made it so that when you’re on a mobile device, the cards will switch to a verticle grid where they are stacked onto eachother instead of pairs of two being next to eachother. I’m so close on finishing this project. The only thing that’s left to do is add some sort of “focus” indicator when clicking/selecting a card, which doesn’t work yet since the “:hover” function is interfering with that.

**18-08-2026:**

Today I finished the project. I was struggling A LOT with implementing focus correctly, because of that I unfortunately had to use the help of an AI. The problem was that when clicking the card, the \<a\> element instead would receive the focus instead of the card. The fix was to use “:focus-within” which also registeres when children in the parent get focused.

### WEB-03

**19-08-2026:**

Started working on the project immediately learning on how to use input elements. I’m having a hard time figuring out on how to retrieve the values of those input fields though.

**20-08-2026:**

I learned on how to create “nodes” (elements) in javascript and how to add those to parents as children (well… not really because it didn’t work as expected, but still). I also became a little more comfortable with classes and functions, so that’s excellent!

**21-08-2026:** abscent

**23-08-2026 – 26-08-2026:** away from home

**27-08-2026:**

I didn’t learn too much this session. I tried troubleshooting on how to make the script not complain that the element (the container that holds all the session elements) is null on start, because the script is being run before the DOM has finished intializing. I used an even listener that should’ve fixed the issue, and I think it has, but I’m now getting a new error that isn’t clear as to what the problem is. Next session I think I’ll work on starting a timer and forget about showing the sessions to the user for a bit.

**28-08-2026:**

I was kinda confused this session with everything. There were a bunch of errors and I didn’t really fully get the implementation of the timer. I managed to find a nice article of someone that explained how to implement a timer that you can view in the UI. I think I get the system now, but it was a bit confusing at first. Might be his implementation that’s just confusing to me, or maybe it’s just really me. Either way, the timer works (mostly, with 1 bug I found).

**31-08-2026:**

During this session I've become even more comfortable with styling, which is excellent! I also learned how to change the visiblity of elements, especially in javascript. This session was mostly just fixing and adding stuff, so I didn't necesarilly learn much, but I was pretty productive!

**01-09-2026:**

This session was a bit disasterous because of me not being able to figure out what was causing a specific error/bug with the timer. Luckily, I found the problem at the last moment. To compesate for all the lost time, I quickly implemented a "clear all session" button that learned me how to remove a/all child(ren) from a parent. I think I'm nearly done with this project. I will be doing some more polishing tomorrow in terms of UI, but it should be almost done.

**02-09-2026:**

I'm nearly done finishing the project. The only thing I still need to do is add an 'empty' state for the sessions when no sessions are added yet. I've not done this today yet, because I'm also required to write article/blog post, which takes a lot of time. And because of the rough new schedule I now have to follow because of school, I'll just leave those
two things for tommorow. I did fix a pretty interesting bug, which is listed in the 'what I've learned this session' part at the bottom of the index.html file

**03-09-2026:**

I've finished the project. Added the 'No Sessions' label when there aren't any created sessions, which represents the required empty state.

### PY-01

**04-09-2026:**

I started working on this new assignment. This is honestly way to easy, but it did refresh my memory A LOT in terms of syntax, so it's definitely important I do this still.
I've made the command lines a little harder and more complex to at least make it a bit interesting, but it's still extremely easy 
(since what I'm doing isn't that complex, just some basic account system). I tried finishing the project entirely today, but loading with json got me stuck, because apperantly
json doesn't like it when you try to save a dictionary with a tuple as key to json.

**05-09-2026:**

Opened the project, but was too demotivated to do anything. I did figure out one thing, and that is what I should be doing the next session, which is find a way to convert the current date I want to save to a saveable and loadable json format, since the format I'm currently perusiading isn't compatible with the working flow of json. This is a reletively intensive task, because I'm not THAT familiar with how json works, so that's why I won't be doing this today. I also added a bit more projects I've worked on before, since it is my full portfolio after all. Though I noticed that the file sizes are getting a bit big, so I might stop saving the entire projects and only include the actual scripts.

**06-09-2026:**

I finished the account project by implementing the save and load system properly. It was honestly extremely easy to do so, I just had to think a little about how I wanted to do it. I went for the architecture to just make a __dict__ out of all the UserInformation classes that were saved in the dictionary and add those to a list. Then save that list to a json which I then can load and just create new UserInformation classes from the values of the __dict__ within the list. I also started a new project, since I hadn't yet used the required sets. I made a number guessing game, which was first that came to mind after reading what sets are for and how they work. I finished that project today as well.

**07-09-2026 - 15-09-2026:**

Descision made that I will no longer be doing programming every day, far from that even. Since the new school year has started, there's just no time and discipline/motivation left in me after the long school days I need to make + all of the homework I need to do. This does not mean I'm completely stopping with this, but I will be significantly slowing down stuff, and thus ignoring the given dead lines on the assignment(s).

**19-09-2026:**

I've found out that working in the weekends is basically my only choice from now on, so that's what I'll be doing. I'll try to throw in slightly longer sessions as well.
I'm pretty confused currently with the csv.DictWriter, because apperantly you can't assign any value without it throwing an error after accessing it when the DictWriter stream
is closed. So apperantly it isn't a copy of the value of the DictWriter, but instead a reference? Anyway, my code is a little spaghetti momentarily, so I'll have to refactor it 
a bit tommorrow. And I'll also have to find a way to resolve this problem with the DictWriter.

**26-09-2026:**

It's getting pretty bad; no motivation at all. I described briefely what I did in the 'What I've learned this session' section in the code file. So if interested, check that out.

**02-10-2026:**

It was a successful day, I was able to finish the project by implementing the remaining summaries, and command line commands! I hope I can get decent progress on the new project
tomorrow and the day after!

<<<<<<< Updated upstream
=======
### WEB-04

>>>>>>> Stashed changes
**03-10-2026:**

I didn't do any programming, instead I made the required brief for the website I will be creating. I have a pretty complex/big idea for it, so I might extend the deadline quite a
bit since I think I can learn a lot from this. The briefing has all the required stuff in it and includes a detailed description and layout of the website.

**06-10-2026:**

One school lesson got cancelled, so I got home earlier, thus I had time  to actually do programming, yay! I'm actually genuinely impressed by myself in terms of what I was able to do today and I think I did the styling pretty nicely, eventhough it's all just drafts right now. I didn't learn much, but I was able to refresh my memory on how HTML works and all, so that's nice.

**10-10-2026:**

I started making the top hamburger navigation menu bar, with the help from W3schools, since I'm physically unable to do this myself (as already explained in the 'what I've learned this session within the index.html file). I sure do hope I get better with this type of stuff, but I don't know. Anyway, I also created a fast prototype for the community page. I'm honestly not really sure as to how far I want to go with this webpage in terms of polishing and features. It's probably wise to not go crazy, since I already know creating webpages will definitely not be my special department later.

**14-10-2026:**

I've starting with actually properly reading documentation on how everything is supposed to work, since I'll need a deep understanding of how everything works before being able to make it correctly myself. I learned about how relative/absolute positioning can affect how children behave on scalling of the parent. I'll definitely be spending a lot more time actually reading stuff instead of only doing stuff, which, to me always feels like I'm doing nothing, but that's not true.

**15-10-2026:**

I learned a lot about how to position and scale things the way I want. I also learned how to make a nice layout with a grid display like here: https://www.w3schools.com/css/tryit.asp?filename=trycss_grid_layout_named, which is with an interesting property named "grid-template-areas". I learned how to position a flex item to the right side of a flexbox display with the margin-left being set to "auto". Basically, I got more comfortable with the positioning and understanding of items within different displays!

**16-10-2026:**

S-tier session. It was an absolute vibe. I'm actually really liking web development all of a suddent since the last couple of days! I guess the beginning just sucks because you aren't comfortable with all the styling and stuff. Now, I keep learning new stuff every day and getting more comfortable with the stuff I already know. This webpage is genuinely starting to look pretty decent. Sure, not as good as most modern sites do nowadays, but for a non-artist dev, it's pretty nice imo. I'm really noticing I keep improving and getting more comfortable with all the stuff I need to do. I might actually create a really nice portolio site for myself to show off my portfolio, which... technically I already started making with my first ever web assignment, but it's probably best to start over, since my knowledge has greatly improved. I love to learn new stuff and eventually get comfortable and good at it, it's genuinely awesome! The next big subject I'll tackle soon will probably be cybersecurity. I think I'm going to try to hack my own school's site, since it looks extremely unpolished (worse than this site, like... WAY worse, with blank pages all over the place). Of course, if I actually manage to hack the site, I won't be doing any evil stuff or something like that. But it's just I perfect site to hack I think.

**17-10-2026:**

This was a pretty mixed session, with me working on a lot of different things, mostly fixing and polsishing (by adding new functionalities to elements). Tomorrow I'll finally try to implement the actual google map thingy that shows a real location, should be interesting. There's definitely still a lot to learn about javascript, I just now discovered javascript has some sort of querry system with being able to make jQuerry objects. I'd say my effeciency wasn't great, though not bad either. I worked for a fat 2 hours straight, the time flew by, which is also partly why I feel like I didn't do as much as I could've done. Anway, everything worked out pretty well so there's that.

**19-10-2026:**

Pretty bad session, ain't gonna lie. I've managed to implement the google maps widget thingy, which was way easier than it should've been. That's basically about it. I started implementing logic for checking the input in the forum area (join us), but my typing efficiency has just vanished into the void. It's so bad, I really need to fix my typing accuracy, because it's getting really bad. I guess it's because I don't spend enough time programming anymore because of my annoying school times, ugh. So yeah, I also added some nice labels that show the user when a field is invalid, but those don't yet work the way I want them to work. When I set the display to be inline, the reset just gets thrown all over the place for some reason, so I'll have to look into that. Anyway, I'm hoping on a better, more efficient session tomorrow.
Pretty bad session, ain't gonna lie. I've managed to implement the google maps widget thingy, which was way easier than it should've been. That's basically about it. I started implementing logic for checking the input in the forum area (join us), but my typing efficiency has just vanished into the void. It's so bad, I really need to fix my typing accuracy, because it's getting really bad. I guess it's because I don't spend enough time programming anymore because of my annoying school times, ugh. So yeah, I also added some nice labels that show the user when a field is invalid, but those don't yet work the way I want them to work. When I set the display to be inline, the reset just gets thrown all over the place for some reason, so I'll have to look into that. Anyway, I'm hoping on a better, more efficient session tomorrow.

**20-10-2026:**

I fucked up pretty bad with my git repo, but I think most is fine now. Apperantly I had a mergin conflict and somehow history was rewritten in a way so that it was way behind the actual point it should be at. Luckily I have this branch separate, so I was able to just get my stuff back, otherwise this whole project would've been gone. Anyway, I managed to add the logic I wanted to the join us page, but I think I'm leaving it as is, since sending an actual approvable email request basically requires online servers to be up, which this site is obviously not run on any server (well.. technically it is on my local PC). I'm not sure how I want to continue with that, so I moved on to creating the 'create article' section where users can post articles. Normally, the plan was to have only joined users be able to post, but that'd mean I'd have to implement a whole account system with data base and all, which I'm fine with since I'd learn a lot more about javascript, but it won't really lead anywhere because proper submissions can't really be implemented. I'll maybe do some more research later to see if it maybe is possible to this all locally and thhink about if it's still worth it anyway to implement the profiles/accounts.

**21-10-2026:**

Neutral session. I learned on how you can pass in parameters to function via the "addEventListener" function by just adding an anonymous function witin it. I also refined some of my event handling skills and refactored the code to be a little cleaner, which means I'm getting a little more comfortable with javascript, which is exactly what I wanted! Next session I'll finish the page and I think I'll begin on implementing profiles, since I've decided I want to fidget with databases in javascript to get to know javascript better.

**22-10-2026:**

Pretty nice, relaxing session. I learned a lot by getting some short advice from chatGPT. Because of chatGPT, I got to learn what the vh/vw and fr units stand for, which are actually really helpful! I made a nice layout for the 'create article' page, which was what I needed help with from chatGPT. I needed to make a small change to make it work as I wanted, so I was genuinely very close by just doing it all by myself (without documentation from others online), meanning I'm genuinely getting better, still. I also learned how to open a window via javascript (which I usually do with a <a> element)

**23-10-2026:**

Unfortunately I was a bit short on time, but I did manage to make a small start on my new, occasional subject exploration of cyber security, hacking. This is an area I've wanted to look into for quite a while now to see if I like it and to just understand the concept of how it generally works for basic knowledge. I haven't learned much since I basically only was able to gather resources that are actually useful to read through. One of those resources is a website that literally lets you practise this stuff and learn about it (name is hack the box). I've also saved a couple of pages about subjects I should understand more deeply, like how pings work, VPNs work, etc. I'll be working on this tomorrow as well. Then next week, I'll continue with the WEB-04 assignment.

**24-10-2026:**

I started the junior beginner path in hack the box. I'm really liking it, eventhough I've only done 2 sections. I'm taking it slowly since I'm also making my own notes in word to review later. It takes a long time to write stuff over in my own words, which is why it took me about 2,5 hours to do the first two sections.

**27-10-2026:**

I managed to do something on a normal school day. Who knows, maybe I just had to get used to this new routine. I'll try to do as much programming as possible during weekdays. Since I want to do the cybersecurity course stuff in the weekend (since I need 2-3 hours for that), so if I can work on my assignments during most weekdays, I won't be missing anything. Though I don't think I'll be able to do this consistently, because I usually need the time to study for upcoming tests (which I finished earlier with today since I had time at school to do so). I've decided I'm going to run my own local server on my PC to then communicate with this webpage. To save articles and user information, meaninig I've also decided to escalate this project a bit further into more complex ground (handling databases and encryption for user profiles.). I'll probably need another 10 hours to do all that, so I'll be working about 20 hours on this project in total, which is not too much over my deadline. The upcoming projects/assignments do not look easy, so I'll have to really start locking in on stuff, I guess the AI who created these assignments thought it was clever to start off very easy, then out of nowhere throw insane projects at me. Anyway, that's exactly what I want, so I won't complain.

**29-10-2026:**

I did my first bit of research on how to go about this server client thing, and it's seems honestly way easier than I thought it'd be. I've already got a simple server and client file that are runnable via the terminal. I managed to let them communicate with some provided code from an article and it honestly really reminds me of how I needed to communicate with the server/client application I made that sends files to eachother, so this flow should be fairly easy/familar to me. Next time I'll need to find out on how to send a file to the server via my javascript code (instead of doing this directly via a form, which was used in the article I used today). It shouldn't be too hard I think. I'll just have to call some function on my client via my javascript and pass in the file.

**30-10-2026:**

I made a lot of progress, especially with learning and understanding how HTTP requests work and the whole intended flow. I learned about CORS, which you need for making application/json POSTs, since a OPTIONS requests first gets made before actual data gets send to the server. Since the server runs on a different port than my local computer's web server run by node.js's HTTP module. If you don't allow the port on the server, it won't accept the request and you'll get an error. I also learned about javascript Promises, which monitors the current state of a HTTP request (well, in this specific scenario, that is. Promises are a general javascript feature, so they are also used for other things.). Next time I'll be implementing the proper sending, finally. I'll hopefully also be able to implement the fetching back from the server to actually preview those articles.

**31-10-2026 - 01-11-2026:** Worked on HackTheBox

**02-11-2026:**

Got the article sending and saving working, but honestly it took longer than it should've in my opinion. I learned that the on() functions in node.js are actually events/callbacks, thus they won't get executed immediately, causing code to be after it to possibly run before the event runs, which, in my case caused a problem with my file writing, since I was writing the file before having proccessed the chunk(s). That's also basically it in terms of what I learned, I was mostly debugging why stuff wasn't working, but of course those moments are also important to actually be able to learn. Next session I'll request the server to send all the saved json files to the client so that the client can load the articles and make them openable for the user.

**03-11-2026:**

Got started with implementing a GET call on the server to get all the saved, user-made articles. I made a decent amount of progress and should be able to finish the logic tomorrow. I learned about something called a lexical this, which is the thing you have when doing an arrow function for, for example a callback, meaning the this is inherrited from the surounding of where the function/arrow function was called from. Can be very usefull when you need to access some type of local variable in a class within the function. 

**04-11-2026:**

Very unproductive session, honestly. I worked for an hour but did almost nothing. I still haven't gotten the sending fixed. For some reason, the client isn't receiving any response somehow. The logs aren't being logged, so it seems like no response is getting received. I think I'll continue implementing the actual flow for loading and showing the files first next time, then when that's in place, I'll try to troubleshoot this issue. I got to learn more in depth about async stuff in javascript, which still wasn't very clear since you also are able to have async stuff that you don't await (and thus use callbacks instead). I also learned about HTTP error codes, like 100-500, 100 meaning the server is still processing stuff, 200 meaning success, 300 means that the client has to do an additional action, like going to a different URL to fetch specific data, 400 meaning a client-side error, and 500 meaning a server-side error. I will definitely try to learn and remember these properly.

**05-11-2026:**

Nice session, was pretty locked in and had fun, kinda just vibing whilst still doing a decent amount of work. I really got to notice the bad code I wrote before, apperantly I was doing for loops by assigning the i value to the length of the array I want to loop in without looping backwards, making the loop never trigger since it's already the same length as the array at the beginning. Furthermore, I discovered that apperantly javascript likes to be different and thus uses .push to append something to an array instead of the usual append name. I also just got a better eye on general javascript syntax since I had to fix a dozen of little bugs in my own code, I even declared the dictionary the wrong way in the 'create article' code, which is genuinely impressive, since that syntax is literally the same as in other coding languages. I think I'm just kinda slacking a bit, here's hoping to fix that and having learned from those mistakes (for now). Next time I'll (hopefully) complete this whole article loading thing and probably reaching the end of this assignment/project.  

**06-11-2026:**

I finished the logic for saving and loading the articles. Articles can now be created by the user, saved to the server, then loaded back on the client so that the user and other users is/are able to view the article. I do have a lot to do still. I need to somehow find a way to pass in the article information to the article-viewer.html to then make that page load in the necesarry article information for viewing. I also need to make the article creator much more advanced, since I need the user to be able to specify what things are headers and not. There's still a lot to do, so I need to get going. I'll set my deadline to 25 work hours, if I don't implement everything by then, it's over. Next time I'll first try to implement the proper article viewing, then after make the article creator more advanced.

**07-11-2026 - 08-11-2026:** Worked on Hack the Box

**09-11-2026:**

Started implementing the functionality of being able to actually open the article cards from the articles created by the user on the client side. I've decided to just create two separate files for each article: the metadata, and a HTML that has all the information of the metadata in the HTML. Both get sent to the client, which was very hard to find out on how to implement this. I needed to use AI to come up with using array.map() to add the html to the same send. I obviously wrote the code myself and only asked AI on how to combine the two arrays. It still has errors, though, so I'll have to refine those next time. Shouldn't be too much of a hassle I think, but you never know. If everything goes as planned, I'll have around 3 hours to polish the article creator + 1 hour left after to polish stuff. Then this assignment will be finished!

**10-11-2026:**

Finished implementing the function to create, view the article card, and actually being able to open it in a window. I used a depricated function (document.write) to write the data into the window, since I didn't have a lot of time left. I'm not sure what the correct alternative to this function is, but I'll try to find and use it next time. I didn't learn much special, just that you can use both ["variableName"] and the usual .variablename to access variables, I didn't know the former. Next time I'll try to be fast with implementing the article creator requirements and fix the article cards.

**11-11-2026:**

I managed to add a nice 'body summary' input field within the article creation flow so that the article card only shows a summary of the article, not the whole body, which ruined the point of opening the article. I also replaced the depricated .write() when writing to the article viewer window. Polished some things about the looks of the cards as well. I did have a bit of a hard time adding the 'body summary' input field, mostly because it required me to add more code to json, fetching the element with the querySelector and other parts of it. I'm not sure how I'd be able to make it easier to add more elements, like input fields, to the article creation menu. Everything was a bit cluttered honestly. I might need to refactor it a little at the end (I'm giving myself permission to extend the deadline beyond 25 hours, but only for refactoring in that overtime, since it is a very important habbit.). Anyway, I have 3 hours left, preferably 2 to add all the final features, and 1 hour to polish everything and bugs. Hopefully I'll be able to add most of the functioning to the article creation (like being able to set specific text to be headers to then make the text below it be a section instead of it being one full connected piece of text when viewing the article).

**12-11-2026:**

I managed to implement the logic for making selected text headers, or well, recognizable as header when parsing it into a window. I definitely needed to basically write over the code from an article for this, since I would've never come up on how to do this myself, or well, it'd take a very long time. It work though, so that's nice. For some reason the window.open() has bugged out on me somehow, meaning I can't open the user created articles in a window anymore, meaning I couldn't test if my heading parser actually works or not. I have no idea what happened, the code runs correctly, printing the log that the window opened succesfully, but window.open() just literally doesn't do anything, it doesn't even open the window. I guess that's my next direct encounter for next time. I hope it'll be easy and fast to fix, cause I really do need the time; 2 hours left. I learned that, when accessing a directory that's a step (or multiple steps) behind the file is in, to access it you need to use "../" instead of pasting the entire root directory in there, which is what I did which is why it wasn't working. Genuinely useful knowledge to now know about!

**16-11-2026:**

I gotta be honest: I kinda cheated. I gave myself an extra hour, but only because I was very useless yesterday. I got the article header sorting implemented, but unfortunately AI had to do it for me, because I was doing it completely wrong. To be fair, the programming sector is changing heavily, because of AI, so I'm kind of supposed to use AI, sadly. I'm still kind of upset about that news; that AI is basically changing my dream job to be something else than I want it to be. I've decided to keep giong and learning, because knowing how technology works is handy nevertheless. I would've honestly never been able to implement the article header logic myself, since it works with regex and all that, which I HEAVILY need to get familar with, since I know nothing about it. Here's a helpful site that could help me learn regex later: https://regex101.com/?utm_source=chatgpt.com . Tomorrow is the last hour of work I can do. I'm not going to start with the next assignment up till next week, since I'll be gone in the weekend. Maybe because of that if I really want to, I could spend the extended deadline time to refactor stuff and review all the stuff I made. I just hate using AI, because I want to be able to do it myself and when I do use it, I feel like I'm a bad dev since I should be able to figure it out myself, with the help of docs like all devs did in the past. But I NEED to use AI, since that's literally becoming a requirement for the sector. I'm also not sure on how to continue with the assignments; do I keep doing them and complete ALL of them, or do I switch and learn other stuff, like C++? I think I'll just continue for now, but AI hasn't made things better, that's for certain.

**18-11-2026:**

I'm glad to say that the project is finished, done. I've spent the last hour I had before the deadline to polish stuff, which took up all the time and with that I think I've managed to polish everything to my liking. I'm fairly proud of the end design, whilst it is not a website that you'd see online (probably), it is nicely done for someone like me who isn't really artistic. With this done, I can either do the refactoring I talked about earlier tomorrow, or leave it as is and have the next two days off before next weeks comes around the corner, which is when I'll start with the next assignment.

**19-11-2026:**

I did the last thing for this project, which was refactoring the code I've written. I've changed all the variables to instead be a let or const, since that's the standard, clean code way to go about stuff in javascript. I also made some repeated code be in functions instead + did some other stuff. It wasn't much, since most code was fine as is. I also fixed the problem with the inputtrea within the create article page to resize when adding a header, which wasn't the case before. All in all, like I already said, I'm glad with how everything turned out. And with that said, the assignment finished.

**20-11-2026 - 29-11-2026:** Break + hack the box

**30-11-2026:**

I'm currently in a major demotivation state. I'm noticing that really I'm not remembering anything from all the projects I've done before. I've started working on the database project, but I genuinely know absolutely NOTHING anymore from the last time I did something with sqlite, which was I think 2 years ago. That's a long time, I guess, but still, I forgot major C# syntax as well, eventhough I've coded in C# for more than 3 years now, with a short break everything's just gone it feels like. I didn't even know how to create an array and that you couldn't create a const array because it's an object that can only be initialized during runtime. I pretty much didn't do anything to the project.

**01-12-2026:**

It was a pretty decent session, though the time flew away, so I kinda got the feeling I didn't do a lot compared to how much time has passed. Right at the moment where I was looking at how long I'd have left, I expected there to be 30 mins left, but that appeared to be 0, the time had already fully passed. I worked a bit longer, since I felt I didn't do nearly enough for the time I had. Anyway, I got a clearer picture when you'd want to make use of foreign keys within a DB (which is required for this assignment) and how to do so, though, I'm still missing crucial syntax, which currently is giving me an error. I also learned that there are two ways of constructing/creating a sqlite command, which is either by creating a command with the sqliteCommand class directly, or just by using the CreateCommand() from you already initialized connection.

**04-12-2026:**

Decent session, managed to do a decent amount. I'll have to implement CLI commands that can actually be used to add games and maybe edit games within the command line without having predetermined stuff. I also will need to implement logic for the sorted games category to actually sort games in order and be in that order in the database (or maybe just fetch all of the items from the database and parse them when viewing is requested). I got to learn a thing or two today, one being that you can actually add elements to a readonly list, the thing you can't do is acutally change its reference by assigning something to it, which I kinda can't believe how I didn't know this. I find that the readonly keyword really is similar to javascript's const keyword, which is also readable and changeable in the way the list is here, just that you can't reassign the reference.

**07-12-2026:**

Honestly a pretty useless session. I'm not saying I didn't do anything, I did, but really something that would be done by AI these days, because it's just so time consuming and so easy to make a the same time. I'm talking about creating a command line that handles the user commands. I'm nearly done with the first command, which is the biggest one to implement. Next time, I'll definitely make sure to just ask AI to do this for me, since it's unecesarry in how much time it costs and how easy it is to implement. I'm not learning anything from this, which defeats the point.

**10-12-2026:**

Managed to finish the game adding function within the command line commands. It now fully works and adds the game to the database, aswell as saving it making it persist throughout all sessions until deletion of the database. I learned something new today: the new keyword within classes that are inherriting from another class. It's used to essentially hide the function of the class you're inherriting, so that when you're calling the function, the function of the class you're hiding it in gets called instead. This way you can alter the original function to behave differently, like calling the base.FunctionName() + adding some custom logic. When calling a function from an object that was instantiated from the original parent inheritance, the override function will still be called as expected, but the new function won't be "hidden" anymore, since you're calling it from the parent essentially. The new function will only be called when the object was instantiated as the object that's inherting from the main class (so the reference is the same object that you're instantiating).

**11-12-2026:**

Absolute cinema day. I literally worked on a project for 4 hours straight. Might be my new record honestly. I learned A LOT and I won't be telling them all here. You can check out my discoveries in the first push of the "EpubReaderParser". I genuinely learned a lot of different stuff, making me understand javascript more and more over time. I got to learn what the flow of working with a browser extension is like + interacting with the DOM of the site the user is one whilst having the extension active.

**14-12-2026:**

Pretty decent, though sadly the time passed very quickly and I had to wait a lot because of testing the actual parsing in action, which took 4+ minutes the first time because of a big delay (to make sure that the parsing is done 100% correctly). I did a very fast parse after, with a delay of 500ms, which delivered different results, which is extremely frustrating, since I can't find out what the actual differences are in those two files. The faster parse has way more words, I'm talking +20000 or so. So there's definitely a big difference between them. I checked a couple of sections of the text, but both parses looked identical and no duplicate text found in neither. I'm not sure how to figure out which file is the correct one (if even one of them), maybe there's some site I can use to find the differences. I'll parse a few more times tomorrow, with different delays to see what the outcomes are. Sadly that's just mostly waiting, but I guess that's the nature of this project - it's a parser after all.

**15-12-2026:**

I'm really enjoying this project. It's been a while that I'm genuinely enjoying my time programming in a way that I want to continue doing it even when I need to stop. I guess it's maybe because I'm actually making something that's: rewarding + somewhat complex + a tool I'm actually genuinely going to use a couple of times, not just because of being able to do something faster, but to do something that isn't practically possible without the tool. I've never really made anything that I'm genuinely using. I guess I should be doing that more, but it's hard to come up with such projects. Anyway, I managed to figure out why that delay was fixing my parsing logic; it turned out to be exactly what I thought it would be, which I wrote down in the file. But TLDR; The delay was needed to make sure the text of the chapter gets loaded in properly so that it doesn't get the text that's still from the old chapter. Despite fixing this, I've found a very bad bug. The program isn't counting the chapters properly. I'm almost certain I've made it worse than it was, but that's something I'll get to fix next time. I have no clue what's going wrong, but I'll look into it. I do now know that my very first, slow parse is fully complete, so the thing I made the tool for I already have. I do want to use the tool for multiple other books, so that's 1 reason as to why I'm polishing this and making it work well, other than just wanting to finish a clean project. I have a feeling this tool won't be working until eternity, possibly sooner than later it will stop functioning, because honestly, the implementation of thow the book's contents aren't well protected at all; you can literally just get it from the HTML viewable in the devtools. Anyway, I'm able to conclude that the faster you're parsing, the more mistakes the parser makes, which is somewhat what you'd expect, probably. I guess my job is to make the parser work so that it's able to do it as fast as possible without tripping up, basically optimizing the tool.

**16-12-2026:**

Nice session, nearly finished the parser. There are a couple things left to do: more testing on which speed is still consistently accurate (the fastest speed until now is 1000ms, being fully consistent), finish the menu UI to be a bit cleaner, and test it on a few other books. That last one is especially important, because new problems may appear since some book configurations/stylings might be a little different, though I don't think it'll be a problem. The code is not really depending on the specific class names/element ID's from the specific book, these are all general ID's/class names used for all books, at least I hope so, though I'm pretty sure this is the case. I've managed to implement the book to be downloadable when parsing is done, be in a nicely formatted markdown file, and fixed some bugs. It's pretty much fully functional, very nice! I managed to get a quick sneek peek on how blobs work (and URLs) when using them for letting the user be able to download files as well.

**17-12-2026:**

Very nice session, managed to do a lot, mainly the styling of the UI and some code reinforcement (making sure no bugs will happen). I think I'm pretty much done. The only thing there is left to do is test it on a couple of other books, adding an option to export it in different file formats, and implement an options menu for the user where he can change the delays of the page flipping, etc. Maybe some more UI refinements as well and we're done!

**19-12-2026:**

I'm starting to like programming this project so much that I'm literally running out of time to play the game I want to play. I'm not upset about it though, since I'd rather do this right now than play the game, which is great! I've made pretty substantial progress, it was a very long session once again, about 3,5 hours I think. I really should do more stuff like this. But like I said earlier, it's hard to come up with this stuff all the time. Right now it's genuinely a use to me, since I NEED it. I learned a couple of nice, cool things once again as well and was able to refine the UI even further, added a settings menu, refactored the code so that it's more separated (in a clean way), added localStorage for the settings, tested the tool out on a different book for which I had to make a couple of small changes that were too specific to the book I've been testing. I'm talking very little changes, meaning I did a pretty good job in generalizing the code. I think I'll be able to finish the project tomorrow, the day after I'll be doing hack the box, the day after that probably too, then after those days, I will continue with my database, gamelibrary project.

**20-12-2026:**

Pretty slugish session, honestly. I got stuck on 1 bug for way too long. I managed to fix it, but it took a lot of time. I managed to implement the last couple of things though I'm still not done. I still need to do the 2 things that are listed, which are basically just testing. I got blocked, with a 403 error, which is interesting. It's probably just because the parser is requesting page refreshes rapidly on all the different books I've tried, which may trigger a firewall since it's thinking I'm doing some sort of attack that sends a bunch of requests to the server to crash it. I sure hope that's the case, cuz otherwise I don't know what caused it. I'm hoping the forbidden error is gone within the next 24 hours. We'll see I guess. I didn't learn much, just implemented the last couple of things.

**21-12-2026:**

Finished the parser! It is now done. It took me way longer than I aniticipated, meaning I wasn't able to do any hack the box today, I guess I'll do that tomorrow and the day after. I spent about 2,5 hours finishing everything. It took me that long since I came up with an idea that I needed to implement, that being the first time popup, which explains the user how to use the extension + some tips that get shown when it's his first time opening it. I did that and a ton of other things like making the extension icon, some more settings, etc. I'm very proud of this project, the UI looks genuinely nice and polished, and the parser it self works pretty reliable, especially when you consider that it works not on 1 book, but pretty much all the books that are digitally available on epub (which is the name of the service that gives you access to the e-book). Alongside me enjoying the project a lot, I also learned a lot from it once again + it was my first time creating a browser extension, which is super cool since I've wanted to do that for a while now. If my memory is correct, I think one of the assignments in the future I will be working on features me needing to create some sort of steam plugin, which is essentially just a browser plugin/extension as well, since steam is a webpage. I can use the knowledge I gained from this project there as well, so that's awesome!