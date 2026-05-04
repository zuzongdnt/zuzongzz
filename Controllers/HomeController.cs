using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using mec.Models;

namespace mec.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult Privacy()
    {
        return View();
    }

    public IActionResult Login()
    {
        return View();
    }

    public IActionResult Register()
    {
        return View();
    }

    public IActionResult C300()
    {
        return View("c300");
    }

    public IActionResult AMG()
    {
        return View("amg");
    }

    public IActionResult Maybach()
    {
        return View("maybach");
    }

    public IActionResult CarDetail(string id)
    {
        // Redirect to dedicated pages
        if (id == "c300") return RedirectToAction("C300");
        if (id == "amg") return RedirectToAction("AMG");
        if (id == "maybach") return RedirectToAction("Maybach");
        return RedirectToAction("C300");
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
