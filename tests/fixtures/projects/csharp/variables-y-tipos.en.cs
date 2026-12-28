const string Store = "Lighthouse";
int order = 42;
string title = "Atlas of birds";
char section = 'N';
int pages = 264;
int price = 18500;
bool delivery = false;
double readingHours = 9.8;
int fullHours = (int)readingHours;

Console.WriteLine($"{Store} Books");
Console.WriteLine($"Order: {order:D5}");
Console.WriteLine($"Title: {title}");
Console.WriteLine($"Section: {section}");
Console.WriteLine($"Pages: {pages}");
Console.WriteLine($"Price: $ {price}");
Console.WriteLine($"Home delivery: {delivery}");
Console.WriteLine($"Full reading hours: {fullHours}");
