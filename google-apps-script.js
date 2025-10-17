/**
 * Google Apps Script for Jessica J's Portfolio Backend
 * 
 * This script handles:
 * 1. Contact form submissions
 * 2. Game score submissions
 * 
 * Setup Instructions:
 * 1. Go to https://script.google.com/
 * 2. Create a new project
 * 3. Replace the default code with this script
 * 4. Create a new Google Sheet with columns:
 *    - For Contact: Timestamp, Type, Name, Email, Message
 *    - For Game: Timestamp, Type, PlayerName, Score
 * 5. Update the SPREADSHEET_ID below with your sheet ID
 * 6. Deploy as a web app with execute permissions for "Anyone"
 * 7. Copy the web app URL and update it in the Contact.js and MiniGame.js components
 */

// Replace this with your Google Sheet ID
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Portfolio Data';

function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get the spreadsheet
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    
    // Prepare the row data
    let rowData = [];
    
    if (data.type === 'contact') {
      // Contact form data
      rowData = [
        new Date().toISOString(),
        'Contact',
        data.name || '',
        data.email || '',
        data.message || '',
        data.timestamp || ''
      ];
    } else if (data.type === 'game_score') {
      // Game score data
      rowData = [
        new Date().toISOString(),
        'Game Score',
        data.playerName || '',
        data.score || 0,
        data.timestamp || '',
        ''
      ];
    }
    
    // Append the data to the sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Handle GET requests (optional)
  return ContentService
    .createTextOutput(JSON.stringify({
      message: 'Jessica J Portfolio Backend API',
      version: '1.0.0',
      endpoints: {
        'POST /': 'Submit contact form or game score'
      }
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Setup function to create headers in the spreadsheet
 * Run this once when setting up the script
 */
function setupSpreadsheet() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  
  // Clear existing content
  sheet.clear();
  
  // Add headers
  sheet.getRange(1, 1, 1, 6).setValues([
    ['Timestamp', 'Type', 'Name/PlayerName', 'Email/Score', 'Message/GameTimestamp', 'Extra']
  ]);
  
  // Format headers
  const headerRange = sheet.getRange(1, 1, 1, 6);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4285f4');
  headerRange.setFontColor('white');
  
  // Auto-resize columns
  sheet.autoResizeColumns(1, 6);
  
  console.log('Spreadsheet setup completed!');
}

/**
 * Test function to verify the setup
 */
function testConnection() {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();
    console.log('Connection successful! Sheet has', data.length, 'rows');
    return true;
  } catch (error) {
    console.error('Connection failed:', error);
    return false;
  }
}
