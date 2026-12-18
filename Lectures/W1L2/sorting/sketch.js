let arr = [];
let highlightedIndices = new Set(); // Set to keep track of highlighted indices
let shuffled;
let stepSpeed = 10; // Speed of the sorting steps in milliseconds
let startTime; // Variable to store the start time of the sorting process

function setup() {
    createCanvas(600, 400);
    createButtons();
    createArray();
    rectMode(CENTER);
}


function draw() {   
    background(0);
    
    for (let i = 0; i < arr.length; i++) {
        if (highlightedIndices.has(i)) {
            fill(255, 0, 255); // Pink for highlighted elements
        } else {
            fill(255);
        }
        rect(i * 6 + 3, height - arr[i] / 2, 4, arr[i]);
    }
}



/**
 * Creates an array of 100 elements with values from 4 to 400 (inclusive) in increments of 4.
 */
function createArray() {
    arr = [];
    for (let i = 0; i < 100; i++) {
        arr.push((i + 1) * 4);
    }
}

/**
 * Shuffles the array, saves a copy of the shuffled array, and assigns it to the original array.
 */
function resetArray() {
    highlightedIndices.clear(); // Clear highlighted indices when resetting
    shuffled = shuffle(arr);
    arr = shuffled;
}

/**
 * Performs a single step of the bubble sort algorithm.
 * @param {number} i The current pass number.
 * @param {number} j The current index being compared.
 */
function bubbleSortStep(i, j) {
    console.log("still running")
    highlightedIndices.clear(); // Clear previous highlights
    highlightedIndices.add(j); // Highlight the current index
    highlightedIndices.add(j + 1); // Highlight the next index
    if (arr[j] > arr[j + 1]) {
        // Swap arr[j] and arr[j + 1]
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
    }
    if (j < arr.length - i - 2) {
        j++;
    } else {
        j = 0;
        i++;
    }
    if (i >= arr.length - 1) {
        console.log("Bubble Sort Time Taken: " + round((millis() - startTime) / stepSpeed) + " ms"); // Log the time taken
        return; // Sorting is complete
    }
    setTimeout(() => bubbleSortStep(i, j), stepSpeed); // Call the next step after a delay
}

/**
 * Merges two sorted subarrays into one sorted array.
 * Adapted from https://www.geeksforgeeks.org/merge-sort/
 * @param {any[]} arr The main array to be merged.
 * @param {any[]} left The left subarray.
 * @param {number} middle The middle index.
 * @param {number} right The right index.
 */
async function merge(arr, left, middle, right) {
    
    // Length of both sorted aub arrays
    let l1 = middle - left + 1;
    let l2 = right - middle;
    // Create new subarrays
    let arr1 = new Array(l1);
    let arr2 = new Array(l2);
    
    // Assign values in subarrays
    for (let i = 0; i < l1; ++i) {
        arr1[i] = arr[left + i];
        await sleep(stepSpeed); // Delay for visualization
    }
    for (let i = 0; i < l2; ++i) {
        arr2[i] = arr[middle + 1 + i];
        await sleep(stepSpeed); // Delay for visualization
    }

    // To travesrse and modify main array
    let i = 0,
        j = 0,
        k = left;
        
    // Assign the smaller value for sorted output
    while (i < l1 && j < l2) {
        highlightedIndices.clear(); // Clear previous highlights
        highlightedIndices.add(k); // Highlight the current index in the main array
        if (arr1[i] < arr2[j]) {
            arr[k] = arr1[i];
            ++i;
        } else {
            arr[k] = arr2[j];
            j++;
        }
        k++;
        await sleep(stepSpeed); // Delay for visualization
    }
    // Update the remaining elements
    while (i < l1) {
        highlightedIndices.clear(); // Clear previous highlights
        highlightedIndices.add(k); // Highlight the current index in the main array
        arr[k] = arr1[i];
        i++;
        k++;
        await sleep(stepSpeed); // Delay for visualization
    }
    while (j < l2) {
        highlightedIndices.clear(); // Clear previous highlights
        highlightedIndices.add(k); // Highlight the current index in the main array
        arr[k] = arr2[j];
        j++;
        k++;
        await sleep(stepSpeed); // Delay for visualization
    }
}

/**
 * Sorts an array using the merge sort algorithm.
 * Adapted from https://www.geeksforgeeks.org/merge-sort/
 * @param {any[]} arr The array to be sorted.
 * @param {number} left The left index.
 * @param {number} right The right index.
 */
async function mergeSort(arr, left, right) {
    console.log("calling mergeSort with left: " + left + ", right: " + right);
    if (left >= right) {
        return;
    }
    
    // Middle index to create subarray halves
    let middle = left + parseInt((right - left) / 2);
    
    // Apply mergeSort to both the halves
    await mergeSort(arr, left, middle);
    await mergeSort(arr, middle + 1, right);
    
    // Merge both sorted parts
    await merge(arr, left, middle, right);
    console.log("Finished merging with left: " + left + ", middle: " + middle + ", right: " + right);
}   

/**
 * Pauses the execution for a specified number of milliseconds.
 * @param {number} ms 
 * @returns {Promise} A promise that resolves after a specified number of milliseconds.
 */
const sleep = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));


/**
 * Creates buttons for the sorting algorithms and reset functionality.
 */
function createButtons() {
    let shuffleBtn, bubbleBtn, mergeBtn;
    const main = select("main");
    shuffleBtn = createButton("Shuffle");
    shuffleBtn.parent(main);
    shuffleBtn.size(80, 30);
    shuffleBtn.position(0, height + 20);
    shuffleBtn.mousePressed(() => resetArray());

    bubbleBtn = createButton("Bubble Sort");
    bubbleBtn.parent(main);
    bubbleBtn.size(100, 30);
    bubbleBtn.position(width - 100, height + 20);
    bubbleBtn.mousePressed(() => {
        arr = [...shuffled]; // Reset the array to the shuffled state before sorting. Because arrays are reference types, we need to create a new array with the same elements.
        startTime = millis(); // Record the start time
        bubbleSortStep(0, 0);
        
    });

    mergeBtn = createButton("Merge Sort");
    mergeBtn.parent(main);
    mergeBtn.size(100, 30);
    mergeBtn.position(width - 215, height + 20);
    mergeBtn.mousePressed(async () => {
        arr = [...shuffled]; // Reset the array to the shuffled state before sorting
        startTime = millis(); // Record the start time
        await mergeSort(arr, 0, arr.length - 1);
        console.log("Merge Sort Time Taken: " + round((millis() - startTime) / stepSpeed) + " ms"); // Log the time taken
    });
}