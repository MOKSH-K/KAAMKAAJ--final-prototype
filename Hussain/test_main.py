import unittest
from unittest.mock import patch

from fastapi import Response
from starlette.requests import Request

from Hussain import main


class FakeCursor:
    rowcount = 1

    def __init__(self, connection: "FakeDatabaseConnection") -> None:
        self.connection = connection

    def fetchone(self) -> dict[str, int]:
        if self.connection.closed:
            raise RuntimeError("Cursor used after its database connection closed.")
        return {"id": 73}


class FakeDatabaseConnection:
    def __init__(self) -> None:
        self.closed = False
        self.statements: list[tuple[str, tuple[object, ...]]] = []

    def execute(
        self,
        statement: str,
        parameters: tuple[object, ...] = (),
    ) -> FakeCursor:
        self.statements.append((statement, parameters))
        return FakeCursor(self)

    def commit(self) -> None:
        pass

    def rollback(self) -> None:
        pass

    def close(self) -> None:
        self.closed = True


class PostgreSQLAdapterTests(unittest.TestCase):
    def test_cross_site_cookie_requires_secure_transport(self) -> None:
        with patch.dict(
            "os.environ",
            {
                "KAAMKAAJ_COOKIE_SAMESITE": "none",
                "KAAMKAAJ_COOKIE_SECURE": "false",
            },
        ):
            with self.assertRaises(RuntimeError):
                main.session_cookie_options()

    def test_signup_fetches_returned_id_before_connection_closes(self) -> None:
        database = FakeDatabaseConnection()
        response = Response()
        signup = main.UserSignup(
            username="Test User",
            email="test@example.com",
            phone_no="1234567890",
            address="A-001, Krishna Greens",
            password="secure-password",
        )

        with (
            patch.object(main, "DATABASE_URL", "postgresql://test"),
            patch.object(main.psycopg, "connect", return_value=database),
            patch.object(
                main,
                "login_account",
                return_value={"status": "success"},
            ) as login_account,
        ):
            result = main.signup_user(signup, response)

        self.assertEqual(result, {"status": "success"})
        self.assertTrue(database.closed)
        login_account.assert_called_once_with(
            response,
            "user",
            73,
            "Test User",
            "Account created successfully.",
        )
        self.assertIn("%s", database.statements[0][0])
        self.assertEqual(database.statements[0][1][1], "test@example.com")

    def test_booking_keeps_services_as_a_postgresql_array(self) -> None:
        database = FakeDatabaseConnection()
        request = Request(
            {
                "type": "http",
                "method": "POST",
                "path": "/service-requests",
                "headers": [(b"x-csrf-token", b"csrf-token")],
                "query_string": b"",
                "server": ("testserver", 80),
                "client": ("testclient", 50000),
                "scheme": "http",
                "http_version": "1.1",
            }
        )
        account = main.AccountSession(
            account_id=12,
            role="user",
            name="Test User",
            csrf_token="csrf-token",
        )
        booking = main.ServiceRequest(
            services=["sweeping", "mopping"],
            property_type="1_bhk",
            address="A-001, Krishna Greens",
        )

        with (
            patch.object(main, "DATABASE_URL", "postgresql://test"),
            patch.object(main.psycopg, "connect", return_value=database),
        ):
            result = main.create_service_request(booking, request, account)

        self.assertEqual(result["id"], 73)
        self.assertEqual(database.statements[0][1][1], ["sweeping", "mopping"])
        self.assertTrue(database.closed)


if __name__ == "__main__":
    unittest.main()
