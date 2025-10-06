var quotes = [
    {
        quote : "“Be yourself; everyone else is already taken.”" , 
        author : " Oscar Wilde"
    } ,
    {
        quote : "“You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.”" , 
        author : " William W. Purkey"
    } ,
    {
        quote : "“I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.”" , 
        author : " Maya Angelou"
    } ,
    {
        quote : "“The person, be it gentleman or lady, who has not pleasure in a good novel, must be intolerably stupid.”" , 
        author : " Jane Austen"
    } ,
    {
        quote : "“There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.”" , 
        author : " Albert Einstein"
    } ,
    {
        quote : "“Good friends, good books, and a sleepy conscience: this is the ideal life.”" , 
        author : " Mark Twain"
    } , 
    {
        quote : "“The fool doth think he is wise, but the wise man knows himself to be a fool.”" , 
        author : "William Shakespeare"
    } ,
    {
        quote : "“Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.”" , 
        author : " Bill Keane"
    } , 
    {
        quote : "“A woman is like a tea bag; you never know how strong it is until it's in hot water.”" , 
        author : "  Eleanor Roosevelt"
    } ,
    {
        quote : "“Love all, trust a few, Do wrong to none: be able for thine enemy Rather in power than use; and keep thy friend Under thy own life's key: be check'd for silence,But ever tax'd for speech.”" , 
        author : " William Shakespeare"
    }
];
var randomQuote;
var randomIndex;
function quoteComesOut(){
    randomIndex = Math.floor(Math.random() * quotes.length);
    randomQuote = quotes[randomIndex];
    document.getElementById("quoteText").innerText = randomQuote.quote;
    document.getElementById("quoteAuthor").innerText = randomQuote.author;
}
