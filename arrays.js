function camelize(string){
return pieces = string.split('-').map((word,index)=> index == 0 ? word : word[0].toUpperCase()+word.slice(1)).join('');
}

function filter(array,min,max){

let soup =[];
do{
    let temp = array.shift();
    if(temp >min && temp<max){
        soup = soup.concat(temp);
    }
}
while(array.length!= 0)
return soup;
}
function filterInPlace(array,min,max){
    for(let i = 0; i< array.length; i++){
        if (array[i] < min || array[i]> max){
            array.splice(i,1);
            i--;
        }
    }

}
function decreaseSort(array){
array.sort().reverse();
}