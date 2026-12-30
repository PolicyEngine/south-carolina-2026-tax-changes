"""Check example-household requests without calling the PolicyEngine API."""

from unittest.mock import patch

import pytest

from scripts import compute_example_households as examples


@pytest.mark.parametrize("with_axes", [False, True], ids=["point", "sweep"])
@pytest.mark.parametrize("mortgage", [False, True], ids=["no_mortgage", "mortgage"])
def test_mortgage_inputs(with_axes: bool, mortgage: bool) -> None:
    profile = {
        "income": 104_000,
        "age_head": 41,
        "married": False,
        "dependents": [],
    }
    if mortgage:
        profile.update(
            home_mortgage_interest=14_142,
            home_mortgage_balance=210_000,
            home_mortgage_origination_year=2021,
        )

    with patch.object(examples.requests, "post") as post:
        post.return_value.json.return_value = {"result": {}}
        examples.calc(examples.build_household(profile, with_axes=with_axes), None)

    post.assert_called_once()
    household = post.call_args.kwargs["json"]["household"]
    if with_axes:
        assert household["axes"][0][0]["count"] == 201
    else:
        assert "axes" not in household

    filer = household["people"]["you"]
    unit = household["tax_units"]["your tax unit"]
    assert "first_home_mortgage_interest" not in unit
    assert "home_mortgage_interest" not in unit
    if mortgage:
        assert filer["home_mortgage_interest"] == {"2026": 14_142}
        assert unit["first_home_mortgage_balance"] == {"2026": 210_000}
        assert unit["first_home_mortgage_origination_year"] == {"2026": 2021}
    else:
        assert "home_mortgage_interest" not in filer
        assert "first_home_mortgage_balance" not in unit
        assert "first_home_mortgage_origination_year" not in unit
