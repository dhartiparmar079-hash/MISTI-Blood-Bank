
class BloodGroup(models.Model):
    GROUP_CHOICES = [
        ("A+", "A+"),
        ("A-", "A-"),
        ("B+", "B+"),
        ("B-", "B-"),
        ("AB+", "AB+"),
        ("AB-", "AB-"),
        ("O+", "O+"),
        ("O-", "O-"),
    ]

    group = models.CharField(
        max_length=3,
        choices=GROUP_CHOICES,
        unique=True
    )

    def __str__(self):
        return self.group
