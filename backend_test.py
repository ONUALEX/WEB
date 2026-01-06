#!/usr/bin/env python3
"""
Backend API Testing for Thought Pyramid Art Centre
Tests all backend endpoints for contact form and newsletter subscription
"""

import requests
import json
import uuid
from datetime import datetime
import sys
import os

# Get backend URL from environment
BACKEND_URL = "https://thought-pyramid.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name, success, message, response_data=None):
        """Log test results"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'response_data': response_data,
            'timestamp': datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name}")
        print(f"   {message}")
        if response_data:
            print(f"   Response: {response_data}")
        print()
        
        if not success:
            self.failed_tests.append(result)
    
    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.base_url}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data:
                    self.log_test("API Root", True, f"API is accessible. Message: {data['message']}")
                    return True
                else:
                    self.log_test("API Root", False, "API accessible but unexpected response format")
                    return False
            else:
                self.log_test("API Root", False, f"API not accessible. Status: {response.status_code}")
                return False
        except Exception as e:
            self.log_test("API Root", False, f"Connection error: {str(e)}")
            return False
    
    def test_contact_form_valid_submission(self):
        """Test valid contact form submission"""
        test_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "message": "I am interested in your art classes and would like more information about enrollment."
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=test_data)
            
            if response.status_code == 201:
                data = response.json()
                required_fields = ['id', 'name', 'email', 'message', 'created_at', 'status']
                
                if all(field in data for field in required_fields):
                    if data['name'] == test_data['name'] and data['email'] == test_data['email']:
                        self.log_test("Contact Form - Valid Submission", True, 
                                    "Contact form submitted successfully with correct data", data)
                        return data['id']  # Return ID for cleanup if needed
                    else:
                        self.log_test("Contact Form - Valid Submission", False, 
                                    "Data mismatch in response", data)
                else:
                    self.log_test("Contact Form - Valid Submission", False, 
                                "Missing required fields in response", data)
            else:
                self.log_test("Contact Form - Valid Submission", False, 
                            f"Unexpected status code: {response.status_code}. Response: {response.text}")
        except Exception as e:
            self.log_test("Contact Form - Valid Submission", False, f"Request error: {str(e)}")
        
        return None
    
    def test_contact_form_invalid_email(self):
        """Test contact form with invalid email"""
        test_data = {
            "name": "Jane Smith",
            "email": "invalid-email",
            "message": "This should fail due to invalid email format."
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=test_data)
            
            if response.status_code == 422:  # FastAPI validation error
                self.log_test("Contact Form - Invalid Email", True, 
                            "Correctly rejected invalid email format")
            else:
                self.log_test("Contact Form - Invalid Email", False, 
                            f"Should have returned 422 for invalid email. Got: {response.status_code}")
        except Exception as e:
            self.log_test("Contact Form - Invalid Email", False, f"Request error: {str(e)}")
    
    def test_contact_form_missing_fields(self):
        """Test contact form with missing required fields"""
        test_data = {
            "name": "Test User"
            # Missing email and message
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=test_data)
            
            if response.status_code == 422:  # FastAPI validation error
                self.log_test("Contact Form - Missing Fields", True, 
                            "Correctly rejected submission with missing fields")
            else:
                self.log_test("Contact Form - Missing Fields", False, 
                            f"Should have returned 422 for missing fields. Got: {response.status_code}")
        except Exception as e:
            self.log_test("Contact Form - Missing Fields", False, f"Request error: {str(e)}")
    
    def test_get_contact_submissions(self):
        """Test retrieving contact submissions"""
        try:
            response = requests.get(f"{self.base_url}/contact")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("Get Contact Submissions", True, 
                                f"Successfully retrieved {len(data)} contact submissions")
                    return data
                else:
                    self.log_test("Get Contact Submissions", False, 
                                "Response is not a list", data)
            else:
                self.log_test("Get Contact Submissions", False, 
                            f"Unexpected status code: {response.status_code}")
        except Exception as e:
            self.log_test("Get Contact Submissions", False, f"Request error: {str(e)}")
        
        return None
    
    def test_newsletter_subscription_valid(self):
        """Test valid newsletter subscription"""
        # Use unique email to avoid duplicates
        unique_email = f"test.user.{uuid.uuid4().hex[:8]}@example.com"
        test_data = {
            "email": unique_email
        }
        
        try:
            response = requests.post(f"{self.base_url}/newsletter/subscribe", json=test_data)
            
            if response.status_code == 201:
                data = response.json()
                required_fields = ['id', 'email', 'subscribed_at', 'active']
                
                if all(field in data for field in required_fields):
                    if data['email'] == test_data['email'] and data['active'] == True:
                        self.log_test("Newsletter - Valid Subscription", True, 
                                    "Newsletter subscription successful", data)
                        return data['email']  # Return email for duplicate test
                    else:
                        self.log_test("Newsletter - Valid Subscription", False, 
                                    "Data mismatch in response", data)
                else:
                    self.log_test("Newsletter - Valid Subscription", False, 
                                "Missing required fields in response", data)
            else:
                self.log_test("Newsletter - Valid Subscription", False, 
                            f"Unexpected status code: {response.status_code}. Response: {response.text}")
        except Exception as e:
            self.log_test("Newsletter - Valid Subscription", False, f"Request error: {str(e)}")
        
        return None
    
    def test_newsletter_duplicate_subscription(self, email):
        """Test duplicate newsletter subscription prevention"""
        if not email:
            self.log_test("Newsletter - Duplicate Prevention", False, 
                        "No email provided from previous test")
            return
        
        test_data = {
            "email": email
        }
        
        try:
            response = requests.post(f"{self.base_url}/newsletter/subscribe", json=test_data)
            
            if response.status_code == 400:
                data = response.json()
                if "already subscribed" in data.get('detail', '').lower():
                    self.log_test("Newsletter - Duplicate Prevention", True, 
                                "Correctly prevented duplicate subscription")
                else:
                    self.log_test("Newsletter - Duplicate Prevention", False, 
                                f"Wrong error message: {data}")
            else:
                self.log_test("Newsletter - Duplicate Prevention", False, 
                            f"Should have returned 400 for duplicate. Got: {response.status_code}")
        except Exception as e:
            self.log_test("Newsletter - Duplicate Prevention", False, f"Request error: {str(e)}")
    
    def test_newsletter_invalid_email(self):
        """Test newsletter subscription with invalid email"""
        test_data = {
            "email": "not-an-email"
        }
        
        try:
            response = requests.post(f"{self.base_url}/newsletter/subscribe", json=test_data)
            
            if response.status_code == 422:  # FastAPI validation error
                self.log_test("Newsletter - Invalid Email", True, 
                            "Correctly rejected invalid email format")
            else:
                self.log_test("Newsletter - Invalid Email", False, 
                            f"Should have returned 422 for invalid email. Got: {response.status_code}")
        except Exception as e:
            self.log_test("Newsletter - Invalid Email", False, f"Request error: {str(e)}")
    
    def test_get_newsletter_subscribers(self):
        """Test retrieving newsletter subscribers"""
        try:
            response = requests.get(f"{self.base_url}/newsletter/subscribers")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("Get Newsletter Subscribers", True, 
                                f"Successfully retrieved {len(data)} newsletter subscribers")
                    return data
                else:
                    self.log_test("Get Newsletter Subscribers", False, 
                                "Response is not a list", data)
            else:
                self.log_test("Get Newsletter Subscribers", False, 
                            f"Unexpected status code: {response.status_code}")
        except Exception as e:
            self.log_test("Get Newsletter Subscribers", False, f"Request error: {str(e)}")
        
        return None
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 60)
        print("THOUGHT PYRAMID ART CENTRE - BACKEND API TESTING")
        print("=" * 60)
        print(f"Testing backend at: {self.base_url}")
        print()
        
        # Test API connectivity first
        if not self.test_api_root():
            print("❌ API is not accessible. Stopping tests.")
            return False
        
        # Contact Form Tests
        print("🔍 TESTING CONTACT FORM APIs")
        print("-" * 40)
        self.test_contact_form_valid_submission()
        self.test_contact_form_invalid_email()
        self.test_contact_form_missing_fields()
        self.test_get_contact_submissions()
        
        print()
        
        # Newsletter Tests
        print("🔍 TESTING NEWSLETTER APIs")
        print("-" * 40)
        subscribed_email = self.test_newsletter_subscription_valid()
        self.test_newsletter_duplicate_subscription(subscribed_email)
        self.test_newsletter_invalid_email()
        self.test_get_newsletter_subscribers()
        
        # Summary
        print()
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = total_tests - len(self.failed_tests)
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {len(self.failed_tests)}")
        
        if self.failed_tests:
            print("\n❌ FAILED TESTS:")
            for test in self.failed_tests:
                print(f"  - {test['test']}: {test['message']}")
        
        print()
        success_rate = (passed_tests / total_tests) * 100 if total_tests > 0 else 0
        print(f"Success Rate: {success_rate:.1f}%")
        
        return len(self.failed_tests) == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    
    if success:
        print("🎉 All tests passed!")
        sys.exit(0)
    else:
        print("💥 Some tests failed!")
        sys.exit(1)