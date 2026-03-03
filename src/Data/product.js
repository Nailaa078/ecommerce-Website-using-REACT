import { Heart } from "lucide-react";
                   //Cards data for New & Trendings
import newP1 from '../assets/NewTrendingP1.webp'
import newP2 from '../assets/NewTrendingP2.webp'
import newP3 from '../assets/NewTrendingP3.webp'
import newP4 from '../assets/NewTrendingP4.webp'
import newP5 from '../assets/NewTrendingP5.webp'
import newP6 from '../assets/NewTrendingP6.webp'
import newP7 from '../assets/NewTrendingP7.webp'
 
                // cards for best seller peco
import peco1 from '../assets/pecoP8.webp'
import peco2 from '../assets/pecoP9.webp'
import peco3 from '../assets/pecoP14.webp'
import peco4 from '../assets/pecoP8.webp'
import peco5 from '../assets/pecoP9.webp'
import peco6 from '../assets/pecoP14.webp'


            //    cards for best seller bolliwood
import boli1 from '../assets/boliwood1.webp'
import boli2 from '../assets/boliwood2.webp'
import boli3 from '../assets/boliwood3.webp'
import boli4 from '../assets/boliwood4.webp'
import boli5 from '../assets/boliwood5.webp'
import boli6 from '../assets/boliwood6.webp'
// import boliwood7 from '../assets/boliwood7.webp.webp'
export const list = [

    { 
        type:'newTrend',
        id: 1,
        image: newP1,
        comments: 12,
        format: '12"',
        badge:  "VINYL RECORDS",
        title: 'The Art of Loving',
        artist: 'Olivia Dean',
        price: 39.00,
        priceDisplay: '$39.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {   
        type:'newTrend',
        id: 2,
        image: newP2,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Rise & Fall of the Midwest Princess',
        artist: 'Chappel Roan',
        price: 39.00,
        priceDisplay: '$39.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {   
        type:'newTrend',
        id: 3,
        image: newP3,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'IGOR',
        artist: 'Tyler, The Creator',
        price: 29.00,
        priceDisplay: '$29.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'newTrend',
        id: 4,
        image: newP4,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Get Rich Or Die Tryin',
        artist: '50 Cent',
        price: 45.00,
        priceDisplay: '$45.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'newTrend',
        id: 5,
        image: newP5,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Thriller',
        artist: 'Michael Jackson',
        price: 25.00,
        priceDisplay: '$25.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'newTrend',
        id: 6,
        image: newP6,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Matter of Time',
        artist: 'Laufey',
        price: 43.00,
        priceDisplay: '$43.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'newTrend',
        id: 7,
        image: newP7,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: "Man's Best Friend",
        artist: 'Sabrina Carpenter',
        price: 42.00,
        priceDisplay: '$42.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerPico',
        id: 8,
        image: peco1,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'BAD BUNNY/ DEBI TIRAR MAS FOTOS',
        artist: 'Unkown Artist',
        price: 43.00,
        priceDisplay: '$43.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerPico',
        id: 9,
        image: peco6,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'JPJI/ PISS in The Wind',
        artist: 'Unkown Artist',
        price: 33.00,
        priceDisplay: '$33.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerPico',
        id: 10,
        image: peco3,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Around The Fur',
        artist: 'Deftones',
        price: 36.025,
        priceDisplay: '$36.26',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerPico',
        id: 11,
        image: peco4,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Lust for Life',
        artist: 'Lana Del Rey',
        price: 47.00,
        priceDisplay: '$47.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerPico',
        id: 12,
        image: peco5,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Weekend - After Hours',
        artist: 'Weekend',
        price: 47.00,
        priceDisplay: '$47.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerPico',
        id: 13,
        image: peco2,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'JPJI/ PISS in The Wind',
        artist: 'Unkown Artist',
        price: 33.00,
        priceDisplay: '$33.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerBoliwood',
        id: 14,
        image: boli1,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Lust for Life',
        artist: 'Lana Del Ray',
        price: 47.00,
        priceDisplay: '$47.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerBoliwood',
        id: 15,
        image: boli2,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'John Coltrane- My Favourite Things',
        artist: 'John Coltrane',
        price: 39.00,
        priceDisplay: '$39.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerBoliwood',
        id: 16,
        image: boli3,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'And Justice For All',
        artist: 'Metallica',
        price: 47.00,
        priceDisplay: '$47.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerBoliwood',
        id: 17,
        image: boli4,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Kid A',
        artist: 'Radiohead',
        price: 45.00,
        priceDisplay: '$45.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerBoliwood',
        id: 18,
        image: boli5,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Mr.Morale & The Big Stepers',
        artist: 'Kendrick Lamar',
        price: 54.00,
        priceDisplay: '$54.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    {
        type:'bestSellerBoliwood',
        id: 19,
        image: boli6,
        format: 'SINGLE',
        badge:  "VINYL RECORDS",
        title: 'Pink Fluid- Dark inside the Mood',
        artist: 'Pink Floyd',
        price: 37.00,
        priceDisplay: '$37.00',
        buttons: {
            primary: 'Buy Now',
            secondary: {
                text: 'Save',
                icon: Heart,
                active: false
            }
        }
    },
    
];