export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds: string;
}

export interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

export class BookingClient {
  private readonly baseUrl = 'https://restful-booker.herokuapp.com';
  private readonly jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

  authenticate() {
    return cy.request<{ token: string }>({
      method: 'POST', url: `${this.baseUrl}/auth`,
      body: { username: 'admin', password: 'password123' },
      headers: this.jsonHeaders,
      log: false, failOnStatusCode: false, retryOnNetworkFailure: false,
    });
  }

  create(booking: Booking) {
    return cy.request<CreatedBooking>({
      method: 'POST', url: `${this.baseUrl}/booking`, body: booking,
      headers: this.jsonHeaders,
      failOnStatusCode: false, retryOnNetworkFailure: false,
    });
  }

  read(id: number) {
    return cy.request<Booking>({
      method: 'GET', url: `${this.baseUrl}/booking/${id}`,
      headers: { Accept: 'application/json' }, failOnStatusCode: false,
    });
  }

  update(id: number, booking: Booking, token: string) {
    return cy.request<Booking>({
      method: 'PUT', url: `${this.baseUrl}/booking/${id}`, body: booking,
      headers: { ...this.jsonHeaders, Cookie: `token=${token}` },
      log: false, failOnStatusCode: false, retryOnNetworkFailure: false,
    });
  }

  delete(id: number, token: string) {
    return cy.request({
      method: 'DELETE', url: `${this.baseUrl}/booking/${id}`,
      headers: { Cookie: `token=${token}` },
      log: false, failOnStatusCode: false, retryOnNetworkFailure: false,
    });
  }
}
