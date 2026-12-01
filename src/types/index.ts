export interface Country {
  name:string
  population:number
  region:string
  capital:string
  flags:Flag
  topLevelDomain:string[]
  subregion:string
  borders?:string[]
  currencies:Currency[]
  languages:Language[]
  nativeName:string
}
interface Flag{
    svg:string
    png:string
}
interface Currency{
    code:string
    name:string
    symbol:string
}
interface Language{
  iso639_1:string
  iso639_2:string
    name:string
    nativeName:string
}
