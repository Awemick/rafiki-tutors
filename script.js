// Initialize the application
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
  });
  
  async function initializeApp() {
    // Set up event listeners
    setupEventListeners();
  }
  
  function setupEventListeners() {
    // Auth button
    document.getElementById('authBtn').addEventListener('click', handleAuthClick);
    
    // File uploads
    const fileInput = document.getElementById('fileUpload');
    const imageInput = document.getElementById('imageUpload');
    
    if (fileInput) {
      fileInput.addEventListener('change', handleFileUpload);
    }
    
    if (imageInput) {
      imageInput.addEventListener('change', handleImageUpload);
    }
    
    // Upload area click handlers
    const uploadArea = document.getElementById('uploadArea');
    const imageUploadArea = document.getElementById('imageUploadArea');
    
    if (uploadArea) {
      uploadArea.addEventListener('click', () => document.getElementById('fileUpload').click());
      setupDragAndDrop(uploadArea, 'fileUpload');
    }
    
    if (imageUploadArea) {
      imageUploadArea.addEventListener('click', () => document.getElementById('imageUpload').click());
      setupDragAndDrop(imageUploadArea, 'imageUpload');
    }
    
    // Process file button
    const processFileBtn = document.getElementById('processFileBtn');
    if (processFileBtn) {
      processFileBtn.addEventListener('click', processUploadedFile);
    }
    
    // Extract text button
    const extractTextBtn = document.getElementById('extractTextBtn');
    if (extractTextBtn) {
      extractTextBtn.addEventListener('click', extractTextFromImage);
    }
    
    // Record button
    const recordBtn = document.getElementById('recordBtn');
    if (recordBtn) {
      recordBtn.addEventListener('click', handleRecordClick);
    }
    
    // Generate flashcards button
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
      generateBtn.addEventListener('click', handleGenerateFlashcards);
    }
    
    // Save transcript button
    const saveTranscriptBtn = document.getElementById('saveTranscriptBtn');
    if (saveTranscriptBtn) {
      saveTranscriptBtn.addEventListener('click', saveTranscript);
    }
    
    // Tab navigation
    const tabLinks = document.querySelectorAll('.nav-link');
    tabLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        switchToTab(this.dataset.tab);
      });
    });
    
    // Hero section buttons
    const startLearningBtn = document.getElementById('startLearningBtn');
    const watchDemoBtn = document.getElementById('watchDemoBtn');
    
    if (startLearningBtn) {
      startLearningBtn.addEventListener('click', () => {
        document.querySelector('.nav-link[data-tab="generate"]').click();
      });
    }
    
    if (watchDemoBtn) {
      watchDemoBtn.addEventListener('click', () => {
        alert('Demo video would play here in the full version.');
      });
    }
    
    // Modal close button
    const closeModalBtn = document.querySelector('.close');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => {
        document.getElementById('authModal').classList.add('hidden');
      });
    }
    
    // Click outside modal to close
    window.addEventListener('click', (e) => {
      const modal = document.getElementById('authModal');
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  }
  
  function setupDragAndDrop(dropArea, inputId) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      dropArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
      dropArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
      dropArea.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight() {
      dropArea.classList.add('dragover');
    }
    
    function unhighlight() {
      dropArea.classList.remove('dragover');
    }
    
    dropArea.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
      const dt = e.dataTransfer;
      const files = dt.files;
      document.getElementById(inputId).files = files;
      
      // Trigger the change event manually
      const event = new Event('change');
      document.getElementById(inputId).dispatchEvent(event);
    }
  }
  
  async function handleAuthClick() {
    const authModal = document.getElementById('authModal');
    authModal.classList.remove('hidden');
  }
  
  async function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Show file preview
    document.getElementById('fileName').textContent = file.name;
    document.getElementById('filePreview').classList.remove('hidden');
  }
  
  async function processUploadedFile() {
    const fileInput = document.getElementById('fileUpload');
    const file = fileInput.files[0];
    
    if (!file) {
      alert('Please select a file first.');
      return;
    }
    
    try {
      const text = await readFileAsText(file);
      document.querySelector('.notes-input').value = text;
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Failed to read file. Please try again.');
    }
  }
  
  async function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Show image preview
    const previewImage = document.getElementById('previewImage');
    previewImage.src = URL.createObjectURL(file);
    document.getElementById('imagePreview').classList.remove('hidden');
  }
  
  async function extractTextFromImage() {
    const imageInput = document.getElementById('imageUpload');
    const file = imageInput.files[0];
    
    if (!file) {
      alert('Please select an image first.');
      return;
    }
    
    try {
      showLoading('Extracting text from image...');
      // Simulate OCR process
      setTimeout(() => {
        const sampleText = "This is a simulation of text extraction from an image. In a real application, this would be actual text extracted using OCR technology.";
        document.querySelector('.notes-input').value = sampleText;
        hideLoading();
        alert('Text extracted successfully!');
      }, 2000);
    } catch (error) {
      console.error('Error extracting text:', error);
      hideLoading();
      alert('Failed to extract text from image. Please try again.');
    }
  }
  
  async function handleRecordClick() {
    const recordBtn = document.getElementById('recordBtn');
    const recordingStatus = document.querySelector('.recording-status');
    const voiceActions = document.querySelector('.voice-actions');
    
    recordBtn.classList.toggle('recording');
    
    if (recordBtn.classList.contains('recording')) {
      recordBtn.innerHTML = '<i class="ri-stop-fill"></i> Stop Recording';
      recordingStatus.classList.remove('hidden');
      voiceActions.classList.remove('hidden');
      
      // Simulate transcription
      setTimeout(() => {
        const transcriptPreview = document.getElementById('transcriptPreview');
        if (transcriptPreview) {
          transcriptPreview.textContent = "This is a simulated transcript of your voice recording. In the full version, this would be actual speech-to-text transcription.";
        }
      }, 2000);
    } else {
      recordBtn.innerHTML = '<i class="ri-mic-fill"></i> Start Recording';
      recordingStatus.classList.add('hidden');
    }
  }
  
  async function saveTranscript() {
    const transcript = document.getElementById('transcriptPreview').textContent;
    document.querySelector('.notes-input').value = transcript;
    alert('Transcript saved to notes!');
  }
  
  async function handleGenerateFlashcards() {
    const inputText = document.querySelector('.notes-input').value;
    if (!inputText.trim()) {
      alert('Please enter some text or upload content first.');
      return;
    }
    
    try {
      showLoading('Generating flashcards...');
      
      // Generate flashcards using AI (simulated)
      setTimeout(() => {
        const flashcards = [
          { question: "What is the capital of France?", answer: "Paris" },
          { question: "What is the largest planet in our solar system?", answer: "Jupiter" },
          { question: "Who wrote 'To Kill a Mockingbird'?", answer: "Harper Lee" },
          { question: "What is the chemical symbol for gold?", answer: "Au" },
          { question: "What year did World War II end?", answer: "1945" }
        ];
        
        // Display flashcards
        displayFlashcards(flashcards);
        
        hideLoading();
      }, 3000);
    } catch (error) {
      console.error('Error generating flashcards:', error);
      hideLoading();
      alert('Failed to generate flashcards. Please try again.');
    }
  }
  
  function displayFlashcards(flashcards) {
    const flashcardsGrid = document.getElementById('flashcardsGrid');
    if (!flashcardsGrid) return;
    
    flashcardsGrid.innerHTML = '';
    
    flashcards.forEach((card, index) => {
      const cardElement = document.createElement('div');
      cardElement.className = 'flashcard';
      cardElement.innerHTML = `
        <div class="flashcard-content">
          <h4>Card ${index + 1}</h4>
          <p><strong>Q:</strong> ${card.question}</p>
          <p><strong>A:</strong> ${card.answer}</p>
        </div>
      `;
      flashcardsGrid.appendChild(cardElement);
    });
    
    // Show results section
    document.getElementById('resultsSection').classList.remove('hidden');
    
    // Add event listeners to the action buttons in results section
    document.getElementById('shareBtn').addEventListener('click', () => {
      alert('Share functionality would be implemented here.');
    });
    
    document.getElementById('saveToLibraryBtn').addEventListener('click', () => {
      alert('Flashcards saved to your library!');
    });
  }
  
  // Helper functions
  function readFileAsText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.onerror = e => reject(reader.error);
      reader.readAsText(file);
    });
  }
  
  function showLoading(message = 'Loading...') {
    const loadingState = document.getElementById('loadingState');
    if (!loadingState) return;
    
    loadingState.querySelector('p').textContent = message;
    loadingState.classList.remove('hidden');
  }
  
  function hideLoading() {
    const loadingState = document.getElementById('loadingState');
    if (loadingState) loadingState.classList.add('hidden');
  }
  
  // Utility function to switch tabs
  function switchToTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    
    // Add active class to target tab
    const targetTab = document.querySelector(`[data-tab="${tabName}"]`);
    if (targetTab) {
      targetTab.classList.add('active');
    }
    
    const targetPane = document.getElementById(`${tabName}-tab`);
    if (targetPane) {
      targetPane.classList.add('active');
    }
  }
  
  // Make switchToTab available globally
  window.switchToTab = switchToTab;