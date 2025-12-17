import unittest
from parfumier.models import User
from werkzeug.security import generate_password_hash

class TestUserModel(unittest.TestCase):
    def test_password_hashing(self):
        password = "secret_password"
        hashed = generate_password_hash(password)

        # Test that the check_password method works correctly
        self.assertTrue(User.check_password(hashed, password))
        self.assertFalse(User.check_password(hashed, "wrong_password"))

    def test_user_attributes(self):
        user = User(
            username="testuser",
            first_name="Test",
            last_name="User",
            email="test@example.com",
            _id="12345",
            is_admin=False,
            avatar="default.png"
        )
        self.assertEqual(user.username, "testuser")
        self.assertEqual(user.email, "test@example.com")
        self.assertFalse(user.is_admin)

if __name__ == '__main__':
    unittest.main()
