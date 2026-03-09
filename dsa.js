/* STACK - Used for Undo Feature */

class Stack{

constructor(){
this.items=[];
}

push(item){
/* store a copy of data */
this.items.push(JSON.parse(JSON.stringify(item)));
}

pop(){
return this.items.pop();
}

isEmpty(){
return this.items.length === 0;
}

}



/* MAX HEAP - Used for Priority Scheduling */

class MaxHeap{

constructor(){
this.heap=[];
}

/* Insert new subject */

insert(node){

this.heap.push(node);

this.bubbleUp();

}

/* Maintain heap property */

bubbleUp(){

let index=this.heap.length-1;

while(index>0){

let parent=Math.floor((index-1)/2);

if(this.heap[parent].priority >= this.heap[index].priority)
break;

[this.heap[parent],this.heap[index]] =
[this.heap[index],this.heap[parent]];

index=parent;

}

}

/* Remove highest priority subject */

extractMax(){

if(this.heap.length === 0)
return null;

if(this.heap.length === 1)
return this.heap.pop();

let max=this.heap[0];

this.heap[0] = this.heap.pop();

this.bubbleDown();

return max;

}

/* Restore heap */

bubbleDown(){

let index=0;

while(true){

let left = 2*index + 1;
let right = 2*index + 2;
let largest = index;

if(left < this.heap.length &&
this.heap[left].priority > this.heap[largest].priority)

largest = left;

if(right < this.heap.length &&
this.heap[right].priority > this.heap[largest].priority)

largest = right;

if(largest === index)
break;

[this.heap[index],this.heap[largest]] =
[this.heap[largest],this.heap[index]];

index = largest;

}

}

isEmpty(){
return this.heap.length === 0;
}

}