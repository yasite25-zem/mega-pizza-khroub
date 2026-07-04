// Image map by keyword. Keeps generated menu photos in one place and lets us
// share images within variant families (all crêpes → one crêpe hero, etc.).
// Phase 2 will replace shared families with unique per-item hero images.

import margarita from "@/assets/menu/pizza-margarita.jpg";
import pizzaViande from "@/assets/menu/pizza-viande.jpg";
import pizzaPoulet from "@/assets/menu/pizza-poulet.jpg";
import pizzaOrientale from "@/assets/menu/pizza-orientale.jpg";
import pizzaVeg from "@/assets/menu/pizza-veg.jpg";
import pizzaSeafood from "@/assets/menu/pizza-seafood.jpg";
import pizzaFromage from "@/assets/menu/pizza-fromage.jpg";
import pizzaThon from "@/assets/menu/pizza-thon.jpg";
import pizzaSaumon from "@/assets/menu/pizza-saumon.jpg";
import tacosPoulet from "@/assets/menu/tacos-poulet.jpg";
import tacosViande from "@/assets/menu/tacos-viande.jpg";
import tacosRoyal from "@/assets/menu/tacos-royal.jpg";
import souffle from "@/assets/menu/souffle.jpg";
import seafoodFish from "@/assets/menu/seafood-fish.jpg";
import seafoodShrimp from "@/assets/menu/seafood-shrimp.jpg";
import pastaAlfredo from "@/assets/menu/pasta-alfredo.jpg";
import pastaBolognese from "@/assets/menu/pasta-bolognese.jpg";
import pastaSeafood from "@/assets/menu/pasta-seafood.jpg";
import saladCaesar from "@/assets/menu/salad-caesar.jpg";
import saladThon from "@/assets/menu/salad-thon.jpg";
import fries from "@/assets/menu/fries.jpg";
import escalope from "@/assets/menu/escalope.jpg";
import kebab from "@/assets/menu/kebab.jpg";
import chickenCrispy from "@/assets/menu/chicken-crispy.jpg";
import filet from "@/assets/menu/filet.jpg";
import crepe from "@/assets/menu/crepe.jpg";
import gaufre from "@/assets/menu/gaufre.jpg";
import bubbleWaffle from "@/assets/menu/bubble-waffle.jpg";
import mousse from "@/assets/menu/mousse.jpg";
import pancake from "@/assets/menu/pancake.jpg";
import cheesecake from "@/assets/menu/cheesecake.jpg";
import fruitSalad from "@/assets/menu/fruit-salad.jpg";
import milkshake from "@/assets/menu/milkshake.jpg";
import tiramisu from "@/assets/menu/tiramisu.jpg";
import juice from "@/assets/menu/juice.jpg";
import mojito from "@/assets/menu/mojito.jpg";
import coffee from "@/assets/menu/coffee.jpg";
import cocktail from "@/assets/menu/cocktail.jpg";

import type { CategoryId } from "./menu";

export function resolveImage(name: string, category: CategoryId): string {
  const n = name.toLowerCase();

  if (category === "pizza") {
    if (/margar/.test(n)) return margarita;
    if (/orient|merguez/.test(n)) return pizzaOrientale;
    if (/v[eé]g[eé]t/.test(n)) return pizzaVeg;
    if (/anchois/.test(n)) return pizzaThon;
    if (/thon/.test(n)) return pizzaThon;
    if (/saumon/.test(n)) return pizzaSaumon;
    if (/crevet|fruits de mer|8 saveurs|royale/.test(n)) return pizzaSeafood;
    if (/fromage|camembert|roquefort|4 saisons/.test(n)) return pizzaFromage;
    if (/dinde|poulet/.test(n)) return pizzaPoulet;
    if (/campione|viande|hach/.test(n)) return pizzaViande;
    if (/supp/.test(n)) return pizzaFromage;
    return margarita;
  }
  if (category === "boisee") {
    if (/saumon/.test(n)) return pizzaSaumon;
    if (/crevet|fruits/.test(n)) return pizzaSeafood;
    if (/fromage/.test(n)) return pizzaFromage;
    if (/merguez/.test(n)) return pizzaOrientale;
    if (/viande/.test(n)) return pizzaViande;
    if (/dinde|poulet|maison/.test(n)) return pizzaPoulet;
    return pizzaFromage;
  }
  if (category === "tacos") {
    if (/royal|maxi/.test(n)) return tacosRoyal;
    if (/viande|merguez|foie/.test(n)) return tacosViande;
    return tacosPoulet;
  }
  if (category === "souffle") return souffle;
  if (category === "seafood") {
    if (/crevet/.test(n)) return seafoodShrimp;
    return seafoodFish;
  }
  if (category === "pasta") {
    if (/alfredo/.test(n)) return pastaAlfredo;
    if (/bolog/.test(n)) return pastaBolognese;
    if (/fruits|crevet|mer/.test(n)) return pastaSeafood;
    return pastaAlfredo;
  }
  if (category === "salads") {
    if (/frit/.test(n)) return fries;
    if (/soupe/.test(n)) return seafoodFish;
    if (/c[eé]sar/.test(n)) return saladCaesar;
    return saladThon;
  }
  if (category === "mains") {
    if (/filet|steak|mechoui|farci|cordon/.test(n)) return filet;
    if (/kebab|chich|halabi|libanais|oriental|medrouba|kebb/.test(n)) return kebab;
    if (/crispy|american|fajita|mexicain/.test(n)) return chickenCrispy;
    return escalope;
  }
  if (category === "desserts") {
    if (/tiramisu/.test(n)) return tiramisu;
    if (/cheesecake/.test(n)) return cheesecake;
    if (/milkshake/.test(n)) return milkshake;
    if (/mousse/.test(n)) return mousse;
    if (/gaufre/.test(n)) return gaufre;
    if (/bubble/.test(n)) return bubbleWaffle;
    if (/pancake/.test(n)) return pancake;
    if (/salade de fruits|brochet|fruits au/.test(n)) return fruitSalad;
    return crepe;
  }
  if (category === "drinks") {
    if (/mojito/.test(n)) return mojito;
    if (/caf[eé]|espresso|cappuccino|nespresso|chocolat|th[eé]|infusion/.test(n)) return coffee;
    if (/cocktail|monta|santiago/.test(n)) return cocktail;
    return juice;
  }
  return margarita;
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[àáâãäå]/g, "a")
    .replace(/[éèêë]/g, "e")
    .replace(/[íìîï]/g, "i")
    .replace(/[óòôöõ]/g, "o")
    .replace(/[úùûü]/g, "u")
    .replace(/ç/g, "c")
    .replace(/[()./]/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
