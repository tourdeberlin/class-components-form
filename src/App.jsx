import {
  Box,
  Button,
  FormControl,
  Select,
  InputLabel,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import "./App.css";
import { Component } from "react";

class App extends Component {
  constructor() {
    super();

    this.state = {
      name: "",
      email: "",
      countries: [],
      selectedCountry: "",
      cities: [],
      selectedCity: "",
      errors: {},
      addPhone: false,
      phone: "",
    };
  }

  componentDidMount() {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://countriesnow.space/api/v0.1/countries",
        );

        if (!response.ok) {
          throw new Error("Ошибка загрузки данных");
        }

        const data = await response.json();
        this.setState({ countries: data.data });
      } catch (error) {
        console.error(error);
      }
    };

    fetchCountries();
  }

  handleCountryChange = (e) => {
    const countryName = e.target.value;

    const selectedCountry = this.state.countries.find(
      (item) => item.country === countryName,
    );
    console.log(selectedCountry);

    this.setState({
      selectedCountry: countryName,
      cities: selectedCountry.cities,
    });
    console.log(this.state);
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const errors = {};

    if (!this.state.name) {
      errors.name = "Введите имя";
    }

    if (!this.state.email) {
      errors.email = "Введите email";
    }

    if (!this.state.selectedCountry) {
      errors.selectedCountry = "Выберите страну";
    }

    if (!this.state.selectedCity) {
      errors.selectedCity = "Выберите город";
    }

    if (this.state.addPhone && !this.state.phone) {
      errors.phone = "Введите телефон";
    }

    this.setState({ errors });

    const { name, email, selectedCountry, selectedCity, phone } = this.state;

    if (Object.keys(errors).length > 0) {
      return;
    }
    console.log(name, email, selectedCountry, selectedCity, phone);
  };

  render() {
    return (
      <Box
        component="form"
        noValidate
        onSubmit={this.handleSubmit}
        sx={{
          width: 500,
          mx: "auto",
          mt: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          label="Имя"
          type="text"
          required
          error={Boolean(this.state.errors.name)}
          helperText={this.state.errors.name}
          onChange={(e) => this.setState({ name: e.target.value })}
          value={this.state.name}
        />
        <TextField
          label="Email"
          type="email"
          required
          error={this.state.errors.email}
          helperText={this.state.errors.email}
          onChange={(e) => this.setState({ email: e.target.value })}
          value={this.state.email}
        />
        <FormControl fullWidth>
          <InputLabel required>Страна</InputLabel>
          <Select
            label="Страна"
            value={this.state.selectedCountry}
            onChange={this.handleCountryChange}
            error={this.state.errors.selectedCountry}
          >
            {this.state.countries.map((item) => (
              <MenuItem key={item.country} value={item.country}>
                {item.country}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel required>Город</InputLabel>
          <Select
            label="Город"
            value={this.state.selectedCity}
            onChange={(e) => this.setState({ selectedCity: e.target.value })}
            error={this.state.errors.selectedCity}
          >
            {this.state.cities.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControlLabel
          control={
            <Checkbox
              checked={this.state.addPhone}
              onChange={(e) => this.setState({ addPhone: e.target.checked })}
            />
          }
          label="Добавить телефон"
        ></FormControlLabel>
        {this.state.addPhone && (
          <TextField
            label="Телефон"
            type="tel"
            required
            error={this.state.errors.phone}
            helperText={this.state.errors.phone}
            onChange={(e) => this.setState({ phone: e.target.value })}
            value={this.state.phone}
          />
        )}

        <Button variant="contained" type="submit">
          Отправить
        </Button>
      </Box>
    );
  }
}

export default App;
