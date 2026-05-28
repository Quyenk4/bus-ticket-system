import requests
import json
import uuid

base_url = 'http://localhost:8080/api/v1'

def run():
    print("Logging in...")
    resp = requests.post(f"{base_url}/public/auth/login", json={
        "email": "khachhang@gmail.com",
        "password": "password"
    })
    
    if resp.status_code != 200:
        print("Login failed:", resp.text)
        return
        
    token = resp.json()['data']['accessToken']
    print("Token obtained")
    
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    # We need a trip ID and a tripSeat ID to create a booking. Let's just search for a trip.
    # Actually, we can just grab ANY booking from the database if we have an endpoint for it.
    # Let's get customer bookings
    print("Fetching my bookings...")
    my_bookings_resp = requests.get(f"{base_url}/customer/bookings", headers=headers)
    if my_bookings_resp.status_code == 200 and len(my_bookings_resp.json().get('data', {}).get('content', [])) > 0:
        booking_id = my_bookings_resp.json()['data']['content'][0]['id']
        print(f"Found existing booking: {booking_id}")
    else:
        print("No existing bookings found for this customer. Need to create one.")
        # Try to find a trip
        trips_resp = requests.get(f"{base_url}/public/trips?page=0&size=10")
        if trips_resp.status_code == 200 and len(trips_resp.json().get('data', {}).get('content', [])) > 0:
            trip_id = trips_resp.json()['data']['content'][0]['id']
            # Get seats
            seats_resp = requests.get(f"{base_url}/customer/trips/{trip_id}/seats", headers=headers)
            seats = seats_resp.json()['data']
            available_seat = next((s for s in seats if s['available']), None)
            if available_seat:
                # Create booking
                book_resp = requests.post(f"{base_url}/customer/bookings", headers=headers, json={
                    "tripId": trip_id,
                    "tripSeatIds": [available_seat['id']],
                    "customerName": "Test Customer",
                    "customerPhone": "0987654321",
                    "customerEmail": "khachhang@gmail.com"
                })
                booking_id = book_resp.json()['data']['id']
                print(f"Created new booking: {booking_id}")
            else:
                print("No seats available.")
                return
        else:
            print("No trips available.")
            return
            
    # Now trigger VNPay
    print(f"Triggering VNPay for booking {booking_id}...")
    vnpay_resp = requests.post(f"{base_url}/customer/payments/vnpay/create", headers=headers, json={
        "bookingId": booking_id
    })
    
    print("VNPay Response Status:", vnpay_resp.status_code)
    print("VNPay Response Body:", vnpay_resp.text)

if __name__ == '__main__':
    run()
