
//ex1
  {
   let b=1;
   const c=1; 
   var a="hint";

  }
  /*console.log(b);
  console.log(c);*/
  console.log(a);
//ex2

  const  somme =(a,b) => a+b;
//ex3
  const user={
    name:"nour",
    age:10,
    city:"tunis"
  }
  a=user.name;
  b=user.age;
  console.log(a);
  console.log(b);

//ex4
  const t=[1,2,3];
  //copie
    const t1=[...t];
    t1[1]=7;
    console.log(t1);
  //merg
    t2=[4,5,6];
    const m=[...t,...t2];
    console.log(m);

//ex5
  const livre={
    titre:"locked",
    auteur:"jack ellwood",
    annee:"2025",
    getInfo(){
        return "this is a mystery/horror book about a psycologie teacher trapped in a house by a serial killer and she has 48 hours to leave or else she will have to start working for him"
    }
  }

//ex6

class etudiant{
    constructor (nom,note){
        this.nom=nom;
        this.note=note;
    }
    getMention(){
        if(this.note>=16){
            return " Très bien";
        }else if(this.note>=14){
            return "Bien";
        }else if(this.note>=10){
            return "Passable";
        }else{
            return "Échec";
        }
    }
}
const e1=new etudiant("yassin",14);
const e2=new etudiant("mahmoud",16);
const e3=new etudiant("jana",12);
console.log(e1.getMention());
console.log(e2.getMention());
console.log(e3.getMention());

//ex7
/*
const notes=[12,5,17,9,20];
const moy=notes.reduce((sum,value)=>sum+value,0)/notes.length;
console.log(moy);
const notesDec=[...notes].sort((a,b)=>b-a);
console.log(notesDec);

const notesFilt=notes.filter(note=>note>=10);
console.log(notesFilt);
//ex8
const wait = ms => new Promise(res => setTimeout(res, ms));
const telech= async()=>{
  console.log("Debut");
  await wait(2000);
  console.log("Fin");
}
telech();
//ex9
async function afficherTitres() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    const premiersPosts = posts.slice(0, 5);
    premiersPosts.forEach(post => {
      console.log(post.title);
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des données :', error);
  }
}
afficherTitres();
*/