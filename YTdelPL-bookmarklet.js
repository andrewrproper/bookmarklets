
javascript: 

/*

Bookmarklet for: deleting all items in a YouTube PlayList, one by one

Add this file's whole text, as the target (link) of a bookmark in your browser.
Then, when you click the bookmark, it will run.

*/

function deleteAllListItemsRecursively () {

  showMenuDelayMS = 200;

  btn = document.querySelector('#contents div#menu button#button');
  
  btn.click();
  
  setTimeout(() => {
  
    popupMenu = document.querySelector('ytd-menu-popup-renderer');
    
    menuItems = popupMenu.querySelectorAll('span.yt-formatted-string');
    
    if ( 
       menuItems[0].textContent.startsWith("Remove from") &&
       menuItems[1].textContent == "Watch later"
    ) {
      console.debug("found");
      menuItems[1].click();
      deleteAllListItemsRecursively();
    }
  }, showMenuDelayMS);
  
}

if ( confirm("This will delete all items in the current page's YouTube playlist. Continue?") ) {
   deleteAllListItemsRecursively();
}
